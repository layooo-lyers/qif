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
fn pad2(n : Int32) -> String {
  if n < 10 {
    "0" + n.to_string()
  } else {
    n.to_string()
  }
}

///|
#export_name("qif_convert")
pub fn qif_convert(
  input : String,
  format : String,
  dedup : Bool,
  sort : Bool,
) -> String {
  let res = @qif.parse_and_validate(input)
  let mut doc = res.document
  if dedup {
    doc = @qif.deduplicate(doc)
  }
  if sort {
    doc = {
      accounts: doc.accounts,
      categories: doc.categories,
      transactions: @qif.sort_by_date(doc.transactions),
    }
  }
  match format.to_lower() {
    "json" => @qif.to_json(doc)
    "csv" => @qif.to_csv(doc)
    "beancount" => @qif.to_beancount(doc)
    "ledger" => @qif.to_ledger(doc)
    "qif" => @qif.format_qif(doc)
    _ => "Error: unsupported format '" + format + "'"
  }
}

///|
#export_name("qif_validate_json")
pub fn qif_validate_json(input : String) -> String {
  let res = @qif.parse_and_validate(input)
  let doc = res.document
  let st = doc.stats()
  let dups = @qif.find_duplicates(doc)
  let transfers = @qif.find_transfers(doc)
  let months = @qif.summarize_by_month(doc)
  let cats = @qif.summarize_by_category(doc)

  let mut err_count = 0
  let mut warn_count = 0
  for d in res.diagnostics {
    match d.severity {
      @qif.Severity::Error => err_count = err_count + 1
      @qif.Severity::Warning => warn_count = warn_count + 1
    }
  }

  let buf = StringBuilder()
  buf.write_string("{\"ok\":")
  buf.write_string(if err_count == 0 { "true" } else { "false" })
  buf.write_string(",\"error_count\":")
  buf.write_string(err_count.to_string())
  buf.write_string(",\"warning_count\":")
  buf.write_string(warn_count.to_string())

  buf.write_string(",\"issues\":[")
  for i = 0; i < res.diagnostics.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    let d = res.diagnostics[i]
    let sev = match d.severity {
      @qif.Severity::Error => "error"
      @qif.Severity::Warning => "warning"
    }
    buf.write_string("{\"severity\":")
    buf.write_string(json_escape(sev))
    buf.write_string(",\"code\":")
    buf.write_string(json_escape(d.code))
    buf.write_string(",\"line\":")
    buf.write_string(d.line.to_string())
    buf.write_string(",\"message\":")
    buf.write_string(json_escape(d.message))
    buf.write_char('}')
  }
  buf.write_char(']')

  buf.write_string(",\"stats\":{\"accounts\":")
  buf.write_string(st.account_count.to_string())
  buf.write_string(",\"categories\":")
  buf.write_string(st.category_count.to_string())
  buf.write_string(",\"transactions\":")
  buf.write_string(st.transaction_count.to_string())
  buf.write_string(",\"split_transactions\":")
  buf.write_string(st.split_transaction_count.to_string())
  buf.write_string(",\"total_income\":")
  buf.write_string(json_escape(st.total_income.format()))
  buf.write_string(",\"total_expense\":")
  buf.write_string(json_escape(st.total_expense.format()))
  buf.write_string(",\"net_total\":")
  buf.write_string(json_escape(st.net_total.format()))
  buf.write_string(",\"duplicate_groups\":")
  buf.write_string(dups.length().to_string())
  buf.write_string(",\"transfers\":")
  buf.write_string(transfers.length().to_string())
  buf.write_char('}')

  buf.write_string(",\"monthly\":[")
  for i = 0; i < months.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    let m = months[i]
    buf.write_string("{\"month\":")
    buf.write_string(json_escape(m.year.to_string() + "-" + pad2(m.month)))
    buf.write_string(",\"count\":")
    buf.write_string(m.count.to_string())
    buf.write_string(",\"income\":")
    buf.write_string(json_escape(m.income.format()))
    buf.write_string(",\"expense\":")
    buf.write_string(json_escape(m.expense.format()))
    buf.write_string(",\"net\":")
    buf.write_string(json_escape(m.net.format()))
    buf.write_char('}')
  }
  buf.write_char(']')

  buf.write_string(",\"categories\":[")
  for i = 0; i < cats.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    let c = cats[i]
    buf.write_string("{\"category\":")
    buf.write_string(json_escape(c.category))
    buf.write_string(",\"count\":")
    buf.write_string(c.count.to_string())
    buf.write_string(",\"income\":")
    buf.write_string(json_escape(c.income.format()))
    buf.write_string(",\"expense\":")
    buf.write_string(json_escape(c.expense.format()))
    buf.write_string(",\"net\":")
    buf.write_string(json_escape(c.net.format()))
    buf.write_char('}')
  }
  buf.write_string("]}")
  buf.to_string()
}
