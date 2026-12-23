///|
fn main {
  let sample =
    #|!Account
    #|NMain Checking
    #|TBank
    #|^
    #|!Type:Bank
    #|D12/20'26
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
  let summary = @qif.summarize_by_category(res.document)
  println("--- Category Summary ---")
  for s in summary {
    println(
      s.category +
      " | count=" +
      s.count.to_string() +
      " | income=" +
      s.income.format() +
      " | expense=" +
      s.expense.format() +
      " | net=" +
      s.net.format(),
    )
  }
  println("--- Beancount Export ---")
  println(@qif.to_beancount(res.document))
}
