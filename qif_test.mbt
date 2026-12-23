///|
test "parse_date handles US, EU, ISO, 2-digit, and Quicken apostrophe dates" {
  assert_eq(
    @qif.parse_date("12/24/2026"),
    Some({ year: 2026, month: 12, day: 24, }),
  )
  assert_eq(
    @qif.parse_date("12/24'26"),
    Some({ year: 2026, month: 12, day: 24, }),
  )
  assert_eq(
    @qif.parse_date(" 3/ 5' 6"),
    Some({ year: 2006, month: 3, day: 5, }),
  )
  assert_eq(
    @qif.parse_date("24/12/2026", order=DMY),
    Some({ year: 2026, month: 12, day: 24, }),
  )
  assert_eq(
    @qif.parse_date("2026-12-24"),
    Some({ year: 2026, month: 12, day: 24, }),
  )
  assert_eq(
    @qif.parse_date("02/29/2024"),
    Some({ year: 2024, month: 2, day: 29, }),
  )
  assert_eq(@qif.parse_date("02/29/2025"), None)
  assert_eq(@qif.parse_date("13/01/2026"), None)
  assert_eq(@qif.parse_date(""), None)
}

///|
test "parse_money handles signs, commas, currency symbols, parentheses, and rounding" {
  assert_eq(@qif.parse_money("1,234.56"), Some(@qif.Money::from_cents(123456L)))
  assert_eq(@qif.parse_money("-42.5"), Some(@qif.Money::from_cents(-4250L)))
  assert_eq(@qif.parse_money("-$12.34"), Some(@qif.Money::from_cents(-1234L)))
  assert_eq(@qif.parse_money("$-12.34"), Some(@qif.Money::from_cents(-1234L)))
  assert_eq(@qif.parse_money("(99.95)"), Some(@qif.Money::from_cents(-9995L)))
  assert_eq(@qif.parse_money("100"), Some(@qif.Money::from_cents(10000L)))
  assert_eq(@qif.parse_money(".50"), Some(@qif.Money::from_cents(50L)))
  assert_eq(@qif.parse_money("1.235"), Some(@qif.Money::from_cents(124L)))
  assert_eq(@qif.parse_money("abc"), None)
  assert_eq(@qif.Money::from_cents(-1205L).format(), "-12.05")
  assert_eq(@qif.Money::from_cents(5L).format(), "0.05")
}

///|
test "parse full multi-section QIF with Account, Cat, Bank, CCard, and Splits" {
  let qif =
    #|!Type:Cat
    #|NGroceries
    #|DFood and supermarket
    #|E
    #|B500.00
    #|^
    #|!Account
    #|NMain Checking
    #|TBank
    #|DPrimary account
    #|$1,500.00
    #|/12/24/2026
    #|^
    #|!Type:Bank
    #|D12/20/2026
    #|T-85.40
    #|C*
    #|N1042
    #|PFresh Market
    #|MWeekly shop
    #|A123 Main St
    #|ABeijing
    #|SFood:Groceries
    #|EProduce
    #|$-60.00
    #|SHousehold
    #|ESoap
    #|$-25.40
    #|^
    #|!Type:CCard
    #|D12/22'26
    #|T-19.99
    #|PCloud Host
    #|LSoftware
    #|CR
    #|^
  let res = @qif.parse_and_validate(qif)
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(res.document.categories.length(), 1)
  assert_eq(res.document.accounts.length(), 1)
  assert_eq(res.document.transactions.length(), 2)
  let tx0 = res.document.transactions[0]
  assert_eq(tx0.account_name, "Main Checking")
  assert_eq(tx0.cleared, Cleared)
  assert_eq(tx0.address.length(), 2)
  assert_eq(tx0.splits.length(), 2)
  assert_eq(tx0.splits[0].amount, Some(@qif.Money::from_cents(-6000L)))
  assert_eq(res.document.transactions[1].section, CCard)
  assert_eq(res.document.transactions[1].cleared, Reconciled)
}

///|
test "validate detects split sum mismatch, T/U mismatch, and missing fields" {
  let bad =
    #|!Type:Bank
    #|D12/20/2026
    #|T-100.00
    #|U-99.00
    #|PStore
    #|SCatA
    #|$-40.00
    #|SCatB
    #|$-50.00
    #|^
    #|PNoDateOrAmount
    #|^
  let res = @qif.parse_and_validate(bad)
  let codes = res.diagnostics.map(fn(d) { d.code })
  assert_true(codes.contains("AMOUNT_TU_MISMATCH"))
  assert_true(codes.contains("SPLIT_SUM_MISMATCH"))
  assert_true(codes.contains("MISSING_DATE"))
  assert_true(codes.contains("MISSING_AMOUNT"))
}

///|
test "find_duplicates catches normalized duplicate bank transactions" {
  let qif =
    #|!Type:Bank
    #|D12/21/2026
    #|T-45.00
    #|PCoffee  Shop
    #|^
    #|D12/21/2026
    #|T-45.00
    #|P coffee shop
    #|^
    #|D12/22/2026
    #|T-12.00
    #|PSubway
    #|^
  let res = @qif.parse(qif)
  let dups = @qif.find_duplicates(res.document)
  assert_eq(dups.length(), 1)
  assert_eq(dups[0].indices, [0, 1])
}

///|
test "summarize_by_category aggregates split and non-split items accurately" {
  let qif =
    #|!Type:Bank
    #|D12/01/2026
    #|T3000.00
    #|PEmployer
    #|LSalary
    #|^
    #|D12/05/2026
    #|T-120.00
    #|PMart
    #|SFood
    #|$-80.00
    #|SHousehold
    #|$-40.00
    #|^
    #|D12/06/2026
    #|T-20.00
    #|PCafe
    #|LFood
    #|^
  let res = @qif.parse(qif)
  let summary = @qif.summarize_by_category(res.document)
  assert_eq(summary.length(), 3)
  assert_eq(summary[0].category, "Salary")
  assert_eq(summary[0].income, @qif.Money::from_cents(300000L))
  assert_eq(summary[1].category, "Food")
  assert_eq(summary[1].count, 2)
  assert_eq(summary[1].expense, @qif.Money::from_cents(10000L))
  assert_eq(summary[1].net, @qif.Money::from_cents(-10000L))
}

///|
test "parse -> format_qif -> parse round-trip preserves structure" {
  let qif =
    #|!Account
    #|NWallet
    #|TCash
    #|^
    #|!Type:Cash
    #|D12/24/2026
    #|T-32.50
    #|PCafe, Downtown
    #|MLunch "special"
    #|LFood:Dining
    #|Cc
    #|^
  let res1 = @qif.parse(qif)
  let formatted = @qif.format_qif(res1.document)
  let res2 = @qif.parse(formatted)
  assert_eq(res2.diagnostics.length(), 0)
  assert_eq(res2.document.accounts.length(), res1.document.accounts.length())
  assert_eq(
    res2.document.transactions.length(),
    res1.document.transactions.length(),
  )
  assert_eq(res2.document.transactions[0].payee, "Cafe, Downtown")
  assert_eq(
    res2.document.transactions[0].amount,
    Some(@qif.Money::from_cents(-3250L)),
  )
}

///|
test "to_csv escapes commas and quotes per RFC 4180" {
  let qif =
    #|!Type:Bank
    #|D12/24/2026
    #|T-15.00
    #|PAcme, Inc.
    #|MNote "urgent"
    #|LOffice
    #|^
  let res = @qif.parse(qif)
  let csv = @qif.to_csv(res.document)
  assert_true(csv.contains("\"Acme, Inc.\""))
  assert_true(csv.contains("\"Note \"\"urgent\"\"\""))
}

///|
test "to_beancount exports balanced postings including splits and transfers" {
  let qif =
    #|!Type:Bank
    #|D12/24/2026
    #|T-100.00
    #|PMarket
    #|MWeekly
    #|CR
    #|SFood:Groceries
    #|$-70.00
    #|S[Savings]
    #|$-30.00
    #|^
  let res = @qif.parse(qif)
  let bc = @qif.to_beancount(res.document, currency="CNY")
  assert_true(bc.contains("2026-12-24 * \"Market\" \"Weekly\""))
  assert_true(bc.contains("Assets:Bank:Checking  -100.00 CNY"))
  assert_true(bc.contains("Expenses:Food:Groceries  70.00 CNY"))
  assert_true(bc.contains("Assets:Savings  30.00 CNY"))
}

///|
test "handles CRLF, UTF-8 BOM, missing header, and unterminated EOF gracefully" {
  let messy = "\u{feff}D12/24/2026\r\nT-5.00\r\nPQuick Snack"
  let res = @qif.parse(messy)
  assert_eq(res.document.transactions.length(), 1)
  assert_eq(
    res.document.transactions[0].amount,
    Some(@qif.Money::from_cents(-500L)),
  )
  let codes = res.diagnostics.map(fn(d) { d.code })
  assert_true(codes.contains("MISSING_SECTION_HEADER"))
  assert_true(codes.contains("UNTERMINATED_RECORD"))
}

///|
test "parse and round-trip investment transactions (!Type:Invst)" {
  let invst =
    #|!Type:Invst
    #|D12/15/2026
    #|NBuy
    #|YAAPL
    #|I230.50
    #|Q10
    #|T2,309.95
    #|O4.95
    #|MCore equity position
    #|^
  let res = @qif.parse_and_validate(invst)
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(res.document.transactions.length(), 1)
  let tx = res.document.transactions[0]
  assert_eq(tx.section, Invst)
  assert_eq(tx.action, "Buy")
  assert_eq(tx.security, "AAPL")
  assert_eq(tx.price, Some(@qif.Money::from_cents(23050L)))
  assert_eq(tx.quantity, "10")
  assert_eq(tx.commission, Some(@qif.Money::from_cents(495L)))
  let roundtrip = @qif.parse(@qif.format_qif(res.document))
  assert_eq(roundtrip.document.transactions[0].security, "AAPL")
  assert_eq(roundtrip.document.transactions[0].action, "Buy")
}

///|
test "Money arithmetic avoids floating-point drift (0.10 + 0.20 == 0.30)" {
  let a = @qif.Money::from_cents(10L)
  let b = @qif.Money::from_cents(20L)
  let sum = a.add(b)
  assert_eq(sum, @qif.Money::from_cents(30L))
  assert_eq(sum.format(), "0.30")
  assert_true(sum.sub(@qif.Money::from_cents(30L)).is_zero())
}
