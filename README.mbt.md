# layooo-lyers/qif

Pure MoonBit **QIF (Quicken Interchange Format)** parser, fixed-point financial validator, query/analytics engine, duplicate detector, and JSON / CSV / Beancount converter.

纯 MoonBit 编写的 **QIF 金融账单解析、定点分校验、筛选统计、去重与 JSON / CSV / Beancount 转换库**。

Zero external dependencies · Cross-target (`wasm`, `wasm-gc`, `js`, `native`) · Exact integer-cent (`Int64`) arithmetic.

## Features

- **Full QIF Parsing (`parse`)**: Supports `!Account`, `!Type:Bank`, `!Type:CCard`, `!Type:Cash`, `!Type:Oth A`, `!Type:Oth L`, `!Type:Invst`, `!Type:Cat`, `!Option:AutoSwitch`, multi-line addresses (`A`), and split transactions (`S`/`E`/`$`).
- **Flexible Date & Exact Fixed-Point Money**:
  - Parses `MM/DD/YYYY`, `DD/MM/YYYY`, `YYYY-MM-DD`, 2-digit years, and Quicken Y2K apostrophe years (`12/24'26`, `3/ 5' 6`) with Gregorian leap-year validation.
  - Parses `$1,234.56`, `-42.5`, `(99.95)` accounting negatives into integer cents (`Int64`) with zero floating-point drift.
- **Line-Accurate Diagnostics & Financial Validation (`validate`, `parse_and_validate`)**:
  - Detects missing section headers, unterminated records, invalid dates/amounts, `T`/`U` amount mismatches, and split sum mismatches (`SPLIT_SUM_MISMATCH`).
- **Query, Sort, Deduplication & Analytics (v0.2.0–v0.3.0)**:
  - `filter_transactions` (filter by section, account, category prefix, payee substring, date range, amount range, cleared status) & `sort_by_date`.
  - `find_duplicates`, `deduplicate`, and `merge_documents` (combine multi-month bank statements with automatic deduplication).
  - `reconcile_account` (verify opening + cleared/all transactions against expected closing balance with exact `Int64` discrepancy reporting).
  - `summarize_by_category`, `summarize_by_month`, `summarize_by_payee`, and `summarize_investments`.
- **Lossless Serialization & Export (v0.4.0)**:
  - `format_qif` for canonical QIF round-trip formatting.
  - `to_json` for RFC 8259 JSON with exact `cents` and formatted strings.
  - `to_csv` for RFC 4180 CSV export.
  - `to_beancount` & `to_ledger` for balanced Beancount and Ledger/hledger double-entry postings (including split transactions and `[Account]` transfers, plus `find_transfers`).

## Installation & Quick Start

```bash
moon add layooo-lyers/qif
moon test --target all
moon run cmd/main
```

```moonbit check
///|
test "quick start" {
  let input =
    #|!Type:Bank
    #|D12/24'26
    #|T-100.00
    #|PMarket
    #|SFood:Groceries
    #|$-70.00
    #|SHousehold
    #|$-30.00
    #|^
  let res = @qif.parse_and_validate(input)
  assert_eq(res.diagnostics.length(), 0)
  let clean = @qif.deduplicate(res.document)
  let months = @qif.summarize_by_month(clean)
  assert_eq(months.length(), 1)
  let csv = @qif.to_csv(clean)
  assert_true(csv.contains("Market"))
  let json = @qif.to_json(clean)
  assert_true(json.contains("\"cents\":-10000"))
  let beancount = @qif.to_beancount(clean, currency="USD")
  assert_true(beancount.contains("Expenses:Food:Groceries  70.00 USD"))
}
```

## License

Apache-2.0. See [LICENSE](LICENSE).
