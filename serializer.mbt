///|
/// Serialize a `QifDocument` back into canonical QIF text.
/// Preserves accounts, categories, section switches, and split transactions
/// so `parse(format_qif(doc))` round-trips cleanly.
pub fn format_qif(doc : QifDocument) -> String {
  let out = StringBuilder()

  if doc.categories.length() > 0 {
    out.write_string("!Type:Cat\n")
    for cat in doc.categories {
      if cat.name.length() > 0 {
        out.write_string("N" + cat.name + "\n")
      }
      if cat.description.length() > 0 {
        out.write_string("D" + cat.description + "\n")
      }
      if cat.tax_related {
        out.write_string("T\n")
      }
      if cat.is_income {
        out.write_string("I\n")
      }
      if cat.is_expense {
        out.write_string("E\n")
      }
      match cat.budget_amount {
        Some(m) => out.write_string("B" + m.format() + "\n")
        None => ()
      }
      if cat.tax_schedule.length() > 0 {
        out.write_string("R" + cat.tax_schedule + "\n")
      }
      out.write_string("^\n")
    }
  }

  if doc.accounts.length() > 0 {
    out.write_string("!Account\n")
    for acc in doc.accounts {
      if acc.name.length() > 0 {
        out.write_string("N" + acc.name + "\n")
      }
      if acc.account_type.length() > 0 {
        out.write_string("T" + acc.account_type + "\n")
      }
      if acc.description.length() > 0 {
        out.write_string("D" + acc.description + "\n")
      }
      match acc.credit_limit {
        Some(m) => out.write_string("L" + m.format() + "\n")
        None => ()
      }
      match acc.statement_balance {
        Some(m) => out.write_string("$" + m.format() + "\n")
        None => ()
      }
      match acc.statement_date {
        Some(d) => out.write_string("/" + d.to_qif() + "\n")
        None => ()
      }
      out.write_string("^\n")
    }
  }

  let mut active_section : SectionType? = None
  for tx in doc.transactions {
    let need_header = match active_section {
      Some(prev) => prev != tx.section
      None => true
    }
    if need_header {
      out.write_string(tx.section.to_header() + "\n")
      active_section = Some(tx.section)
    }
    match tx.date {
      Some(d) => out.write_string("D" + d.to_qif() + "\n")
      None => ()
    }
    match tx.amount {
      Some(m) => out.write_string("T" + m.format() + "\n")
      None => ()
    }
    match tx.u_amount {
      Some(u) =>
        match tx.amount {
          Some(t) => if u != t { out.write_string("U" + u.format() + "\n") }
          None => out.write_string("U" + u.format() + "\n")
        }
      None => ()
    }
    let cleared_code = tx.cleared.to_qif_code()
    if cleared_code.length() > 0 {
      out.write_string("C" + cleared_code + "\n")
    }
    if tx.section == Invst {
      if tx.action.length() > 0 {
        out.write_string("N" + tx.action + "\n")
      }
      if tx.security.length() > 0 {
        out.write_string("Y" + tx.security + "\n")
      }
      match tx.price {
        Some(p) => out.write_string("I" + p.format() + "\n")
        None => ()
      }
      if tx.quantity.length() > 0 {
        out.write_string("Q" + tx.quantity + "\n")
      }
      match tx.commission {
        Some(c) => out.write_string("O" + c.format() + "\n")
        None => ()
      }
    } else if tx.number.length() > 0 {
      out.write_string("N" + tx.number + "\n")
    }
    if tx.payee.length() > 0 {
      out.write_string("P" + tx.payee + "\n")
    }
    if tx.memo.length() > 0 {
      out.write_string("M" + tx.memo + "\n")
    }
    for addr in tx.address {
      out.write_string("A" + addr + "\n")
    }
    if tx.category.length() > 0 {
      out.write_string("L" + tx.category + "\n")
    }
    for sp in tx.splits {
      out.write_string("S" + sp.category + "\n")
      if sp.memo.length() > 0 {
        out.write_string("E" + sp.memo + "\n")
      }
      match sp.amount {
        Some(m) => out.write_string("$" + m.format() + "\n")
        None => ()
      }
    }
    out.write_string("^\n")
  }

  out.to_string()
}

///|
fn csv_escape(field : String) -> String {
  let mut needs_quote = false
  for ch in field {
    if ch == ',' || ch == '"' || ch == '\n' || ch == '\r' {
      needs_quote = true
      break
    }
  }
  if !needs_quote {
    return field
  }
  let buf = StringBuilder()
  buf.write_char('"')
  for ch in field {
    if ch == '"' {
      buf.write_string("\"\"")
    } else {
      buf.write_char(ch)
    }
  }
  buf.write_char('"')
  buf.to_string()
}

///|
/// Export all transactions in `doc` to RFC 4180 CSV format.
pub fn to_csv(doc : QifDocument) -> String {
  let out = StringBuilder()
  out.write_string(
    "section,account,date,amount,payee,category,memo,number,cleared,splits\n",
  )
  for tx in doc.transactions {
    let date_s = match tx.date {
      Some(d) => d.to_iso()
      None => ""
    }
    let amt_s = match tx.amount {
      Some(m) => m.format()
      None => ""
    }
    let row = [
      tx.section.to_header(),
      tx.account_name,
      date_s,
      amt_s,
      tx.payee,
      tx.category,
      tx.memo,
      tx.number,
      tx.cleared.to_qif_code(),
      tx.splits.length().to_string(),
    ]
    for i, cell in row {
      if i > 0 {
        out.write_char(',')
      }
      out.write_string(csv_escape(cell))
    }
    out.write_char('\n')
  }
  out.to_string()
}

///|
fn sanitize_beancount_segment(raw : String) -> String {
  let buf = StringBuilder()
  let mut first = true
  for ch in raw {
    let ok = (ch >= 'A' && ch <= 'Z') ||
      (ch >= 'a' && ch <= 'z') ||
      (ch >= '0' && ch <= '9') ||
      ch == '-'
    if ok {
      if first && ch >= 'a' && ch <= 'z' {
        buf.write_char(Int32::unsafe_to_char(ch.to_int() - 32))
      } else if first && ch >= '0' && ch <= '9' {
        buf.write_char('X')
        buf.write_char(ch)
      } else {
        buf.write_char(ch)
      }
      first = false
    } else if ch == ' ' || ch == '_' || ch == '/' {
      if !first {
        buf.write_char('-')
      }
    }
  }
  let res = buf.to_string()
  if res.length() == 0 {
    "Uncategorized"
  } else {
    res
  }
}

///|
fn category_to_beancount_account(cat : String, is_income : Bool) -> String {
  let trimmed = cat.trim().to_owned()
  if trimmed.length() == 0 {
    return if is_income {
      "Income:Uncategorized"
    } else {
      "Expenses:Uncategorized"
    }
  }
  // Handle QIF transfer syntax like [Savings]
  if trimmed.has_prefix("[") && trimmed.has_suffix("]") && trimmed.length() >= 3 {
    let inner = trimmed
      .clamped_view(start=1, end=trimmed.length() - 1)
      .to_owned()
    return "Assets:" + sanitize_beancount_segment(inner)
  }
  let root = if is_income { "Income" } else { "Expenses" }
  let parts : Array[String] = []
  let buf = StringBuilder()
  for ch in trimmed {
    if ch == ':' {
      parts.push(sanitize_beancount_segment(buf.to_string()))
      buf.reset()
    } else {
      buf.write_char(ch)
    }
  }
  parts.push(sanitize_beancount_segment(buf.to_string()))
  let joined = StringBuilder()
  joined.write_string(root)
  for seg in parts {
    joined.write_char(':')
    joined.write_string(seg)
  }
  joined.to_string()
}

///|
fn escape_beancount_str(s : String) -> String {
  let buf = StringBuilder()
  for ch in s {
    if ch == '"' {
      buf.write_string("\\\"")
    } else if ch == '\\' {
      buf.write_string("\\\\")
    } else {
      buf.write_char(ch)
    }
  }
  buf.to_string()
}

///|
/// Export transactions in `doc` to Beancount double-entry ledger format.
/// Handles split transactions and balanced offsetting postings using exact fixed-point cents.
pub fn to_beancount(
  doc : QifDocument,
  default_account~ : String = "Assets:Bank:Checking",
  currency~ : String = "USD",
) -> String {
  let out = StringBuilder()
  for i, tx in doc.transactions {
    if i > 0 {
      out.write_char('\n')
    }
    let date_s = match tx.date {
      Some(d) => d.to_iso()
      None => "1970-01-01"
    }
    let flag = match tx.cleared {
      Cleared | Reconciled => "*"
      _ => "!"
    }
    let payee = escape_beancount_str(tx.payee)
    let memo = escape_beancount_str(tx.memo)
    out.write_string(
      date_s + " " + flag + " \"" + payee + "\" \"" + memo + "\"\n",
    )
    let main_acc = if tx.account_name.length() > 0 {
      "Assets:" + sanitize_beancount_segment(tx.account_name)
    } else {
      default_account
    }
    let amt = match tx.amount {
      Some(m) => m
      None => Money::zero()
    }
    out.write_string(
      "  " + main_acc + "  " + amt.format() + " " + currency + "\n",
    )
    if tx.splits.length() > 0 {
      for sp in tx.splits {
        let sp_amt = match sp.amount {
          Some(m) => m
          None => Money::zero()
        }
        let offset = sp_amt.neg()
        let acc = category_to_beancount_account(sp.category, sp_amt.cents > 0L)
        out.write_string(
          "  " + acc + "  " + offset.format() + " " + currency + "\n",
        )
      }
    } else {
      let offset = amt.neg()
      let acc = category_to_beancount_account(tx.category, amt.cents > 0L)
      out.write_string(
        "  " + acc + "  " + offset.format() + " " + currency + "\n",
      )
    }
  }
  out.to_string()
}
