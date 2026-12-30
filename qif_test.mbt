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

///|
test "QifDate::compare and sort_by_date order transactions chronologically" {
  let qif =
    #|!Type:Bank
    #|D12/25/2026
    #|T-10.00
    #|PLate
    #|^
    #|PNoDate
    #|T-5.00
    #|^
    #|D11/01/2026
    #|T-20.00
    #|PEarly
    #|^
    #|D12/01/2026
    #|T-15.00
    #|PMid
    #|^
  let res = @qif.parse(qif)
  let sorted = @qif.sort_by_date(res.document.transactions)
  assert_eq(sorted.length(), 4)
  assert_eq(sorted[0].payee, "Early")
  assert_eq(sorted[1].payee, "Mid")
  assert_eq(sorted[2].payee, "Late")
  assert_eq(sorted[3].payee, "NoDate")
}

///|
test "filter_transactions supports date range, category prefix, payee, amount, and cleared" {
  let qif =
    #|!Account
    #|NChecking
    #|TBank
    #|^
    #|!Type:Bank
    #|D11/15/2026
    #|T-45.00
    #|PWhole Foods
    #|LFood:Groceries
    #|CR
    #|^
    #|D12/05/2026
    #|T-120.00
    #|PTarget Store
    #|SFood:Snacks
    #|$-30.00
    #|SHousehold
    #|$-90.00
    #|^
    #|D12/10/2026
    #|T2000.00
    #|PEmployer
    #|LSalary
    #|CR
    #|^
  let doc = @qif.parse(qif).document
  let f1 = {
    ..@qif.TransactionFilter::all(),
    category_prefix: Some("food"),
    start_date: Some({ year: 2026, month: 12, day: 1, }),
  }
  let m1 = @qif.filter_transactions(doc, f1)
  assert_eq(m1.length(), 1)
  assert_eq(m1[0].payee, "Target Store")

  let f2 = {
    ..@qif.TransactionFilter::all(),
    cleared: Some(Reconciled),
    min_amount: Some(@qif.Money::from_cents(0L)),
  }
  let m2 = @qif.filter_transactions(doc, f2)
  assert_eq(m2.length(), 1)
  assert_eq(m2[0].payee, "Employer")

  let f3 = {
    ..@qif.TransactionFilter::all(),
    payee_contains: Some("foods"),
    account_name: Some("checking"),
  }
  let m3 = @qif.filter_transactions(doc, f3)
  assert_eq(m3.length(), 1)
  assert_eq(m3[0].payee, "Whole Foods")
}

///|
test "summarize_by_month aggregates cashflow chronologically across months" {
  let qif =
    #|!Type:Bank
    #|D12/10/2026
    #|T-50.00
    #|PCafe
    #|^
    #|D11/01/2026
    #|T1000.00
    #|PClient A
    #|^
    #|D11/20/2026
    #|T-200.00
    #|PRent
    #|^
    #|D12/01/2026
    #|T1500.00
    #|PClient B
    #|^
  let doc = @qif.parse(qif).document
  let months = @qif.summarize_by_month(doc)
  assert_eq(months.length(), 2)
  assert_eq(months[0].year, 2026)
  assert_eq(months[0].month, 11)
  assert_eq(months[0].count, 2)
  assert_eq(months[0].income, @qif.Money::from_cents(100000L))
  assert_eq(months[0].expense, @qif.Money::from_cents(20000L))
  assert_eq(months[0].net, @qif.Money::from_cents(80000L))
  assert_eq(months[1].month, 12)
  assert_eq(months[1].net, @qif.Money::from_cents(145000L))
}

///|
test "summarize_investments tracks buys, sells, dividends, and commissions" {
  let qif =
    #|!Type:Invst
    #|D10/01/2026
    #|NBuy
    #|YAAPL
    #|I200.00
    #|Q5
    #|T1005.00
    #|O5.00
    #|^
    #|D11/15/2026
    #|NDiv
    #|YAAPL
    #|T12.50
    #|^
    #|D12/10/2026
    #|NSell
    #|YAAPL
    #|I220.00
    #|Q5
    #|T1095.00
    #|O5.00
    #|^
  let doc = @qif.parse(qif).document
  let inv = @qif.summarize_investments(doc)
  assert_eq(inv.length(), 1)
  assert_eq(inv[0].security, "AAPL")
  assert_eq(inv[0].buy_count, 1)
  assert_eq(inv[0].sell_count, 1)
  assert_eq(inv[0].dividend_count, 1)
  assert_eq(inv[0].total_commission, @qif.Money::from_cents(1000L))
  assert_eq(inv[0].net_cashflow, @qif.Money::from_cents(10250L))
}

///|
test "deduplicate removes repeated bank rows while keeping first occurrence" {
  let qif =
    #|!Type:Bank
    #|D12/20/2026
    #|T-18.00
    #|PSubway
    #|LTransit
    #|^
    #|D12/20/2026
    #|T-18.00
    #|P  subway 
    #|LTransit
    #|^
    #|D12/21/2026
    #|T-9.50
    #|PCoffee
    #|^
  let doc = @qif.parse(qif).document
  let clean = @qif.deduplicate(doc)
  assert_eq(clean.transactions.length(), 2)
  assert_eq(clean.transactions[0].payee, "Subway")
  assert_eq(clean.transactions[1].payee, "Coffee")
}

///|
test "to_json escapes special characters and emits exact cents" {
  let qif =
    #|!Account
    #|NMain "Primary"
    #|TBank
    #|^
    #|!Type:Bank
    #|D12/24/2026
    #|T-12.34
    #|PBook\\Shop
    #|MQuote "test"
    #|SReading
    #|$-12.34
    #|^
  let doc = @qif.parse(qif).document
  let j = @qif.to_json(doc)
  assert_true(j.contains("\"name\":\"Main \\\"Primary\\\"\""))
  assert_true(j.contains("\"cents\":-1234"))
  assert_true(j.contains("\"formatted\":\"-12.34\""))
  assert_true(j.contains("\"payee\":\"Book\\\\\\\\Shop\""))
  assert_true(j.contains("\"splits\":[{\"category\":\"Reading\""))
}

///|
test "parser handles AutoSwitch directives, unknown fields, and empty input" {
  assert_eq(@qif.parse("").document.transactions.length(), 0)
  let qif =
    #|!Option:AutoSwitch
    #|!Clear:AutoSwitch
    #|!Type:Oth A
    #|D2026-12-24
    #|T($1,200.50)
    #|PAsset Adjust
    #|ZUnknownTag
    #|^
  let res = @qif.parse(qif)
  assert_eq(res.document.transactions.length(), 1)
  assert_eq(res.document.transactions[0].section, OthA)
  assert_eq(
    res.document.transactions[0].amount,
    Some(@qif.Money::from_cents(-120050L)),
  )
  let codes = res.diagnostics.map(fn(d) { d.code })
  assert_true(codes.contains("UNKNOWN_FIELD"))
}

///|
test "parser detects invalid dates, invalid money, and missing split amount" {
  let bad =
    #|!Type:Bank
    #|D99/99/2026
    #|Tnot_a_number
    #|PBroken
    #|SFood
    #|ESplit without dollar amount
    #|^
  let res = @qif.parse_and_validate(bad)
  let codes = res.diagnostics.map(fn(d) { d.code })
  assert_true(codes.contains("INVALID_DATE"))
  assert_true(codes.contains("INVALID_MONEY"))
  assert_true(codes.contains("SPLIT_MISSING_AMOUNT"))
}

///|
test "parse_date supports YMD order and 1970-1999 two-digit years" {
  assert_eq(
    @qif.parse_date("98/07/04", order=YMD),
    Some({ year: 1998, month: 7, day: 4, }),
  )
  assert_eq(
    @qif.parse_date("07/04/98", order=MDY),
    Some({ year: 1998, month: 7, day: 4, }),
  )
  assert_eq(
    @qif.parse_date("04/07/26", order=DMY),
    Some({ year: 2026, month: 7, day: 4, }),
  )
}

///|
test "merge_documents combines monthly QIF exports and removes overlapping duplicates" {
  let nov =
    #|!Account
    #|NChecking
    #|TBank
    #|^
    #|!Type:Bank
    #|D11/28/2026
    #|T-50.00
    #|PBookstore
    #|^
    #|D11/30/2026
    #|T-25.00
    #|PCoffee
    #|^
  let dec =
    #|!Account
    #|NChecking
    #|TBank
    #|^
    #|!Type:Bank
    #|D11/30/2026
    #|T-25.00
    #|P coffee
    #|^
    #|D12/05/2026
    #|T1500.00
    #|PPayroll
    #|^
  let d1 = @qif.parse(nov).document
  let d2 = @qif.parse(dec).document
  let merged = @qif.merge_documents([d1, d2])
  assert_eq(merged.accounts.length(), 1)
  assert_eq(merged.transactions.length(), 3)
  let merged_raw = @qif.merge_documents([d1, d2], deduplicate_txs=false)
  assert_eq(merged_raw.transactions.length(), 4)
}

///|
test "reconcile_account verifies balanced and unbalanced statements including uncleared items" {
  let qif =
    #|!Account
    #|NChecking
    #|TBank
    #|^
    #|!Type:Bank
    #|D12/01/2026
    #|T1000.00
    #|PSalary
    #|CR
    #|^
    #|D12/05/2026
    #|T-250.50
    #|PRent
    #|Cc
    #|^
    #|D12/20/2026
    #|T-49.50
    #|PPending Order
    #|^
  let doc = @qif.parse(qif).document
  let rep = @qif.reconcile_account(
    doc,
    @qif.Money::from_cents(50000L),
    @qif.Money::from_cents(124950L),
    account_name="Checking",
  )
  assert_eq(rep.transaction_count, 3)
  assert_eq(rep.cleared_count, 2)
  assert_eq(rep.uncleared_count, 1)
  assert_true(rep.is_cleared_balanced)
  assert_true(!rep.is_balanced)
  assert_eq(rep.discrepancy, @qif.Money::from_cents(-4950L))
}

///|
test "summarize_by_payee groups case-insensitively and sorts by volume descending" {
  let qif =
    #|!Type:Bank
    #|D12/01/2026
    #|T-15.00
    #|PCoffee Shop
    #|^
    #|D12/02/2026
    #|T-200.00
    #|PSuperMarket
    #|^
    #|D12/03/2026
    #|T-25.00
    #|Pcoffee shop
    #|^
  let doc = @qif.parse(qif).document
  let payees = @qif.summarize_by_payee(doc)
  assert_eq(payees.length(), 2)
  assert_eq(payees[0].payee, "SuperMarket")
  assert_eq(payees[0].expense, @qif.Money::from_cents(20000L))
  assert_eq(payees[1].payee, "Coffee Shop")
  assert_eq(payees[1].count, 2)
  assert_eq(payees[1].expense, @qif.Money::from_cents(4000L))
}

///|
test "to_ledger exports balanced Ledger/hledger entries with splits and transfers" {
  let qif =
    #|!Account
    #|NChecking
    #|TBank
    #|^
    #|!Type:Bank
    #|D12/29/2026
    #|T-200.00
    #|PTransfer & Coffee
    #|MMonthly move
    #|CR
    #|S[Savings]
    #|$-180.00
    #|SFood:Coffee
    #|$-20.00
    #|^
  let doc = @qif.parse(qif).document
  let ledger = @qif.to_ledger(doc, currency="$")
  assert_true(ledger.contains("2026/12/29 * Transfer & Coffee"))
  assert_true(ledger.contains("    ; Monthly move"))
  assert_true(ledger.contains("    Assets:Checking    $-200.00"))
  assert_true(ledger.contains("    Assets:Savings    $180.00"))
  assert_true(ledger.contains("    Expenses:Food:Coffee    $20.00"))
}

///|
test "find_transfers extracts both top-level and split inter-account transfers" {
  let qif =
    #|!Type:Bank
    #|D12/01/2026
    #|T-500.00
    #|PBank Transfer
    #|L[Savings]
    #|^
    #|D12/02/2026
    #|T-20.00
    #|PCafe
    #|LFood
    #|^
    #|D12/03/2026
    #|T-100.00
    #|PMixed
    #|S[Wallet]
    #|$-60.00
    #|SFood
    #|$-40.00
    #|^
  let doc = @qif.parse(qif).document
  let transfers = @qif.find_transfers(doc)
  assert_eq(transfers.length(), 2)
  assert_eq(transfers[0].payee, "Bank Transfer")
  assert_eq(transfers[1].payee, "Mixed")
}

///|
test "QifDocument::stats summarizes accounts, splits, and exact cashflow totals" {
  let qif =
    #|!Account
    #|NChecking
    #|TBank
    #|^
    #|!Type:Bank
    #|D12/01/2026
    #|T2000.00
    #|PSalary
    #|^
    #|D12/15/2026
    #|T-300.50
    #|PStore
    #|SFood
    #|$-200.50
    #|SHome
    #|$-100.00
    #|^
  let st = @qif.parse(qif).document.stats()
  assert_eq(st.account_count, 1)
  assert_eq(st.transaction_count, 2)
  assert_eq(st.split_transaction_count, 1)
  assert_eq(st.total_income, @qif.Money::from_cents(200000L))
  assert_eq(st.total_expense, @qif.Money::from_cents(30050L))
  assert_eq(st.net_total, @qif.Money::from_cents(169950L))
}
