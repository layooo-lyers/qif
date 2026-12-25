///|
fn json_escape(s : String) -> String {
  let buf = StringBuilder()
  buf.write_char('"')
  for ch in s {
    match ch {
      '"' => buf.write_string("\\\"")
      '\\' => buf.write_string("\\\\")
      '\n' => buf.write_string("\\n")
      '\r' => buf.write_string("\\r")
      '\t' => buf.write_string("\\t")
      _ => buf.write_char(ch)
    }
  }
  buf.write_char('"')
  buf.to_string()
}

///|
fn json_opt_date(d : QifDate?) -> String {
  match d {
    Some(v) => json_escape(v.to_iso())
    None => "null"
  }
}

///|
fn json_opt_money(m : Money?) -> String {
  match m {
    Some(v) =>
      "{\"cents\":" +
      v.cents.to_string() +
      ",\"formatted\":" +
      json_escape(v.format()) +
      "}"
    None => "null"
  }
}

///|
/// Serialize a `QifDocument` to RFC 8259 compliant JSON with exact integer
/// `cents` and human-readable `formatted` strings for every monetary field.
pub fn to_json(doc : QifDocument) -> String {
  let out = StringBuilder()
  out.write_string("{\"accounts\":[")
  for i, acc in doc.accounts {
    if i > 0 {
      out.write_char(',')
    }
    out.write_string("{\"name\":")
    out.write_string(json_escape(acc.name))
    out.write_string(",\"account_type\":")
    out.write_string(json_escape(acc.account_type))
    out.write_string(",\"description\":")
    out.write_string(json_escape(acc.description))
    out.write_string(",\"credit_limit\":")
    out.write_string(json_opt_money(acc.credit_limit))
    out.write_string(",\"statement_balance\":")
    out.write_string(json_opt_money(acc.statement_balance))
    out.write_string(",\"statement_date\":")
    out.write_string(json_opt_date(acc.statement_date))
    out.write_char('}')
  }
  out.write_string("],\"categories\":[")
  for i, cat in doc.categories {
    if i > 0 {
      out.write_char(',')
    }
    out.write_string("{\"name\":")
    out.write_string(json_escape(cat.name))
    out.write_string(",\"description\":")
    out.write_string(json_escape(cat.description))
    out.write_string(",\"tax_related\":")
    out.write_string(if cat.tax_related { "true" } else { "false" })
    out.write_string(",\"is_income\":")
    out.write_string(if cat.is_income { "true" } else { "false" })
    out.write_string(",\"is_expense\":")
    out.write_string(if cat.is_expense { "true" } else { "false" })
    out.write_string(",\"budget_amount\":")
    out.write_string(json_opt_money(cat.budget_amount))
    out.write_char('}')
  }
  out.write_string("],\"transactions\":[")
  for i, tx in doc.transactions {
    if i > 0 {
      out.write_char(',')
    }
    out.write_string("{\"section\":")
    out.write_string(json_escape(tx.section.to_header()))
    out.write_string(",\"account_name\":")
    out.write_string(json_escape(tx.account_name))
    out.write_string(",\"date\":")
    out.write_string(json_opt_date(tx.date))
    out.write_string(",\"amount\":")
    out.write_string(json_opt_money(tx.amount))
    out.write_string(",\"payee\":")
    out.write_string(json_escape(tx.payee))
    out.write_string(",\"memo\":")
    out.write_string(json_escape(tx.memo))
    out.write_string(",\"category\":")
    out.write_string(json_escape(tx.category))
    out.write_string(",\"number\":")
    out.write_string(json_escape(tx.number))
    out.write_string(",\"cleared\":")
    out.write_string(json_escape(tx.cleared.to_qif_code()))
    out.write_string(",\"splits\":[")
    for j, sp in tx.splits {
      if j > 0 {
        out.write_char(',')
      }
      out.write_string("{\"category\":")
      out.write_string(json_escape(sp.category))
      out.write_string(",\"memo\":")
      out.write_string(json_escape(sp.memo))
      out.write_string(",\"amount\":")
      out.write_string(json_opt_money(sp.amount))
      out.write_char('}')
    }
    out.write_string("]}")
  }
  out.write_string("]}")
  out.to_string()
}
