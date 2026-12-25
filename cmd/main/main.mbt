///|
fn main {
  let sample =
    #|!Account
    #|NMain Checking
    #|TBank
    #|^
    #|!Type:Bank
    #|D11/25'26
    #|T2,500.00
    #|PRemote Payroll
    #|LSalary
    #|CR
    #|^
    #|D12/21'26
    #|T-125.50
    #|PSuperMarket
    #|MWeekly groceries & household
    #|SGroceries
    #|EFresh produce
    #|$-95.50
    #|SHousehold
    #|ECleaning supplies
    #|$-30.00
    #|^
    #|D12/21'26
    #|T-125.50
    #|P  supermarket 
    #|LShopping
    #|^
  let res = @qif.parse_and_validate(sample)
  println(
    "Parsed transactions: " + res.document.transactions.length().to_string(),
  )
  println("Diagnostics: " + res.diagnostics.length().to_string())
  let dups = @qif.find_duplicates(res.document)
  println("Duplicate groups: " + dups.length().to_string())
  let clean = @qif.deduplicate(res.document)
  println("After deduplicate: " + clean.transactions.length().to_string())
  println("--- Monthly Summary ---")
  for m in @qif.summarize_by_month(clean) {
    println(
      m.year.to_string() +
      "-" +
      m.month.to_string() +
      " | count=" +
      m.count.to_string() +
      " | net=" +
      m.net.format(),
    )
  }
  println("--- JSON Preview ---")
  println(@qif.to_json(clean))
}
