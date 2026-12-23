# layooo-lyers/qif

Pure MoonBit **QIF (Quicken Interchange Format)** parser, fixed-point financial validator, duplicate detector, and CSV / Beancount converter.

Zero external dependencies · Cross-target (`wasm`, `wasm-gc`, `js`, `native`) · Exact integer-cent (`Int64`) arithmetic.

## Features

- **Full QIF Parsing**: Supports `!Account`, `!Type:Bank`, `!Type:CCard`, `!Type:Cash`, `!Type:Oth A`, `!Type:Oth L`, `!Type:Invst`, `!Type:Cat`, multi-line addresses (`A`), and split transactions (`S`/`E`/`$`).
- **Flexible Date & Exact Money Parsing**:
  - Parses `MM/DD/YYYY`, `DD/MM/YYYY`, `YYYY-MM-DD`, 2-digit years, and Quicken Y2K apostrophe years (`12/24'26`, `3/ 5' 6`) with Gregorian leap-year validation.
  - Parses `$1,234.56`, `-42.5`, `(99.95)` accounting negatives into integer cents (`Int64`) with zero floating-point drift.
- **Line-Accurate Diagnostics & Financial Validation**:
  - Detects missing section headers, unterminated records, invalid dates/amounts, `T`/`U` amount mismatches, and split sum mismatches (`SPLIT_SUM_MISMATCH`).
- **Deterministic Deduplication & Category Summary**:
  - `find_duplicates` catches duplicate imported records via normalized fingerprints.
  - `summarize_by_category` computes exact income/expense/net totals per category (attributing split transactions to their sub-categories).
- **Lossless Serialization & Export**:
  - `format_qif` for canonical QIF round-trip formatting.
  - `to_csv` for RFC 4180 CSV export.
  - `to_beancount` for balanced Beancount double-entry postings (including split transactions and `[Account]` transfers).

## Quick Start

```bash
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
  let csv = @qif.to_csv(res.document)
  assert_true(csv.contains("Market"))
  let beancount = @qif.to_beancount(res.document, currency="USD")
  assert_true(beancount.contains("Expenses:Food:Groceries  70.00 USD"))
}
```

## License

Apache-2.0. See [LICENSE](LICENSE).
