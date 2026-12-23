///|
/// Run financial integrity checks across all transactions in `doc`:
/// - `MISSING_DATE`: transaction lacks a valid `D` date
/// - `MISSING_AMOUNT`: transaction lacks a `T`/`U` amount
/// - `AMOUNT_TU_MISMATCH`: `T` and `U` amounts disagree
/// - `SPLIT_SUM_MISMATCH`: sum of split `$` amounts does not equal transaction `T` amount
/// - `SPLIT_MISSING_AMOUNT`: a split entry has no `$` amount
pub fn validate(doc : QifDocument) -> Array[Diagnostic] {
  let diags : Array[Diagnostic] = []
  for tx in doc.transactions {
    if tx.date is None {
      diags.push({
        severity: Error,
        code: "MISSING_DATE",
        line: tx.start_line,
        message: "Transaction at line " +
        tx.start_line.to_string() +
        " is missing a valid date (D).",
      })
    }
    if tx.amount is None {
      diags.push({
        severity: Error,
        code: "MISSING_AMOUNT",
        line: tx.start_line,
        message: "Transaction at line " +
        tx.start_line.to_string() +
        " is missing an amount (T/U).",
      })
    }
    match (tx.amount, tx.u_amount) {
      (Some(t), Some(u)) =>
        if t != u {
          diags.push({
            severity: Error,
            code: "AMOUNT_TU_MISMATCH",
            line: tx.start_line,
            message: "Transaction T amount (" +
            t.format() +
            ") does not match U amount (" +
            u.format() +
            ").",
          })
        }
      _ => ()
    }
    if tx.splits.length() > 0 {
      let mut split_sum = Money::zero()
      let mut all_present = true
      for sp in tx.splits {
        match sp.amount {
          Some(m) => split_sum = split_sum.add(m)
          None => {
            all_present = false
            diags.push({
              severity: Error,
              code: "SPLIT_MISSING_AMOUNT",
              line: sp.line,
              message: "Split item at line " +
              sp.line.to_string() +
              " is missing a '$' amount.",
            })
          }
        }
      }
      if all_present {
        match tx.amount {
          Some(total) =>
            if split_sum != total {
              diags.push({
                severity: Error,
                code: "SPLIT_SUM_MISMATCH",
                line: tx.start_line,
                message: "Split items sum to " +
                split_sum.format() +
                " but transaction total is " +
                total.format() +
                ".",
              })
            }
          None => ()
        }
      }
    }
  }
  diags
}

///|
fn normalize_text(s : String) -> String {
  let buf = StringBuilder()
  let mut last_space = true
  for ch in s.trim().to_lower() {
    if ch == ' ' || ch == '\t' {
      if !last_space {
        buf.write_char(' ')
        last_space = true
      }
    } else {
      buf.write_char(ch)
      last_space = false
    }
  }
  buf.to_string()
}

///|
/// Compute a deterministic deduplication fingerprint for a transaction.
pub fn transaction_fingerprint(tx : Transaction) -> String {
  let date_s = match tx.date {
    Some(d) => d.to_iso()
    None => "NO_DATE"
  }
  let amt_s = match tx.amount {
    Some(m) => m.cents.to_string()
    None => "NO_AMT"
  }
  tx.section.to_header() +
  "|" +
  normalize_text(tx.account_name) +
  "|" +
  date_s +
  "|" +
  amt_s +
  "|" +
  normalize_text(tx.payee) +
  "|" +
  normalize_text(tx.number)
}

///|
/// Detect duplicate transactions in `doc` using deterministic normalized fingerprints.
/// Returns all groups where 2 or more transactions share the same fingerprint.
pub fn find_duplicates(doc : QifDocument) -> Array[DuplicateGroup] {
  let groups : Map[String, DuplicateGroup] = Map([])
  let order : Array[String] = []
  for idx, tx in doc.transactions {
    let fp = transaction_fingerprint(tx)
    match groups.get(fp) {
      Some(g) => {
        g.indices.push(idx)
        g.lines.push(tx.start_line)
      }
      None => {
        groups.set(fp, {
          fingerprint: fp,
          indices: [idx],
          lines: [tx.start_line],
        })
        order.push(fp)
      }
    }
  }
  let result : Array[DuplicateGroup] = []
  for fp in order {
    match groups.get(fp) {
      Some(g) => if g.indices.length() >= 2 { result.push(g) }
      None => ()
    }
  }
  result
}

///|
priv struct CatAccum {
  mut count : Int32
  mut income : Int64
  mut expense : Int64
}

///|
fn add_to_cat(
  table : Map[String, CatAccum],
  order : Array[String],
  raw_cat : String,
  amt : Money,
) -> Unit {
  let key = if raw_cat.trim().length() == 0 {
    "(Uncategorized)"
  } else {
    raw_cat.trim().to_owned()
  }
  let acc = match table.get(key) {
    Some(existing) => existing
    None => {
      let fresh : CatAccum = { count: 0, income: 0L, expense: 0L, }
      table.set(key, fresh)
      order.push(key)
      fresh
    }
  }
  acc.count = acc.count + 1
  if amt.cents >= 0L {
    acc.income = acc.income + amt.cents
  } else {
    acc.expense = acc.expense + -amt.cents
  }
}

///|
/// Aggregate exact fixed-point income, expense, and net totals grouped by category.
/// Split transactions are attributed to each split's individual category.
pub fn summarize_by_category(doc : QifDocument) -> Array[CategorySummary] {
  let table : Map[String, CatAccum] = Map([])
  let order : Array[String] = []
  for tx in doc.transactions {
    if tx.splits.length() > 0 {
      for sp in tx.splits {
        match sp.amount {
          Some(m) => add_to_cat(table, order, sp.category, m)
          None => ()
        }
      }
    } else {
      match tx.amount {
        Some(m) => add_to_cat(table, order, tx.category, m)
        None => ()
      }
    }
  }
  let out : Array[CategorySummary] = []
  for key in order {
    match table.get(key) {
      Some(acc) =>
        out.push({
          category: key,
          count: acc.count,
          income: Money::from_cents(acc.income),
          expense: Money::from_cents(acc.expense),
          net: Money::from_cents(acc.income - acc.expense),
        })
      None => ()
    }
  }
  out
}
