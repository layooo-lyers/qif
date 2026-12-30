# layooo-lyers/qif

Pure MoonBit **QIF (Quicken Interchange Format)** parser, exact fixed-point financial validator, multi-account reconciler, query/analytics engine, duplicate detector, and **JSON / CSV / Beancount / Ledger** converter.

纯 MoonBit 编写的 **QIF 金融账单解析、定点分校验、多账户对账、筛选统计、去重与 JSON / CSV / Beancount / Ledger 转换库**。

- **Zero external dependencies** · Cross-target (`wasm`, `wasm-gc`, `js`, `native`)
- **Exact `Int64` integer-cent arithmetic** — zero IEEE-754 floating-point drift (`0.10 + 0.20 == 0.30`)
- **Never panics on messy bank exports** — recovers gracefully with line-accurate `Diagnostic` items

## Why This Library?

Real-world bank, credit card, and brokerage QIF exports are notoriously inconsistent: mixed `MM/DD/YYYY` / `DD/MM/YYYY` / ISO dates, Quicken Y2K apostrophe years (`12/24'26`, `3/ 5' 6`), accounting parenthesized negatives (`($1,234.56)`), CRLF/UTF-8 BOM prefixes, multi-way split transactions, and overlapping monthly statement exports. `layooo-lyers/qif` provides a single, self-contained MoonBit toolkit for personal finance pipelines, plain-text accounting migrations (Beancount / Ledger / hledger), and automated statement auditing.

## Module Architecture

| File | Responsibility |
| --- | --- |
| `types.mbt` | Core domain models (`QifDate`, `Money`, `SectionType`, `ClearedStatus`, `Transaction`, `SplitItem`, `AccountRecord`, `CategoryRecord`, `QifDocument`, `Diagnostic`) |
| `parser.mbt` | Single-pass state-machine QIF parser (`parse`), flexible Gregorian date parser (`parse_date`), and fixed-point money parser (`parse_money`) |
| `audit.mbt` | Financial integrity validation (`validate`), duplicate detection & removal (`find_duplicates`, `deduplicate`, `transaction_fingerprint`), and category aggregation (`summarize_by_category`) |
| `query.mbt` | Chronological sorting (`sort_by_date`), multi-criteria filtering (`filter_transactions`), and monthly / investment analytics (`summarize_by_month`, `summarize_investments`) |
| `reconcile.mbt` | Multi-statement merging (`merge_documents`), statement balance reconciliation (`reconcile_account`), and payee analytics (`summarize_by_payee`) |
| `serializer.mbt` | Lossless canonical QIF formatter (`format_qif`), RFC 4180 CSV exporter (`to_csv`), and balanced Beancount exporter (`to_beancount`) |
| `ledger.mbt` | Balanced Ledger / hledger exporter (`to_ledger`) and inter-account transfer detector (`find_transfers`) |
| `json_export.mbt` | RFC 8259 JSON exporter (`to_json`) preserving exact `cents` and formatted strings |
| `qif.mbt` | Convenience facade (`parse_and_validate`, `QifDocument::stats`) |
| `cmd/main` | Native CLI tool (`qif`) with `--check`, `--stats`, `--transfers`, `--dedup`, `--sort`, `--to`, `-o`, and stdin (`-`) |
| `cmd/web` & `web/` | MoonBit JS foreign-library (`qif_web.js`) powering the zero-backend **QIF Studio** browser playground (`web/index.html`) |

## Public API Quick Reference

| Category | Public Functions & Methods |
| --- | --- |
| **Parsing & Primitives** | `parse`, `parse_and_validate`, `parse_date`, `parse_money`, `is_leap_year`, `days_in_month`, `Money::{from_cents, zero, add, sub, neg, is_zero, format}`, `QifDate::{is_valid, compare, to_iso, to_qif}` |
| **Validation & Dedup** | `validate`, `transaction_fingerprint`, `find_duplicates`, `deduplicate`, `merge_documents` |
| **Query & Analytics** | `filter_transactions`, `TransactionFilter::all`, `sort_by_date`, `find_transfers`, `QifDocument::stats`, `summarize_by_category`, `summarize_by_month`, `summarize_by_payee`, `summarize_investments` |
| **Reconciliation** | `reconcile_account` (reports `opening_balance`, `computed_closing`, `cleared_closing`, `discrepancy`, `is_balanced`, `is_cleared_balanced`) |
| **Export & Round-Trip** | `format_qif`, `to_csv`, `to_json`, `to_beancount`, `to_ledger` |

## Installation

```bash
moon add layooo-lyers/qif
```

## Quick Start

### 1. Parse, Validate, Deduplicate & Export

```moonbit check
///|
test "quick start parse validate and export" {
  let input =
    #|!Account
    #|NMain Checking
    #|TBank
    #|^
    #|!Type:Bank
    #|D12/24'26
    #|T-100.00
    #|PMarket
    #|CR
    #|SFood:Groceries
    #|$-70.00
    #|SHousehold
    #|$-30.00
    #|^
  let res = @qif.parse_and_validate(input)
  assert_eq(res.diagnostics.length(), 0)
  let clean = @qif.deduplicate(res.document)
  let st = clean.stats()
  assert_eq(st.transaction_count, 1)
  assert_eq(st.split_transaction_count, 1)
  assert_eq(st.total_expense, @qif.Money::from_cents(10000L))

  let months = @qif.summarize_by_month(clean)
  assert_eq(months.length(), 1)
  assert_true(@qif.to_csv(clean).contains("Market"))
  assert_true(@qif.to_json(clean).contains("\"cents\":-10000"))
  assert_true(
    @qif.to_beancount(clean, currency="USD").contains(
      "Expenses:Food:Groceries  70.00 USD",
    ),
  )
  assert_true(
    @qif.to_ledger(clean, currency="$").contains("Expenses:Household    $30.00"),
  )
}
```

### 2. Reconcile Account Statements

```moonbit check
///|
test "quick start reconcile account" {
  let stmt =
    #|!Account
    #|NChecking
    #|TBank
    #|^
    #|!Type:Bank
    #|D12/01/2026
    #|T1,500.00
    #|PPayroll
    #|CR
    #|^
    #|D12/15/2026
    #|T-450.25
    #|PRent
    #|Cc
    #|^
  let doc = @qif.parse(stmt).document
  let report = @qif.reconcile_account(
    doc,
    @qif.Money::from_cents(50000L),
    @qif.Money::from_cents(154975L),
    account_name="Checking",
  )
  assert_true(report.is_balanced)
  assert_true(report.discrepancy.is_zero())
}
```

## Realistic Sample Files (`examples/`)

The `examples/` directory provides three ready-to-use QIF datasets covering common personal-finance workflows:

- [`examples/bank_statement.qif`](examples/bank_statement.qif) — Monthly checking statement with category definitions (`!Type:Cat`), payroll deposits, addresses, inter-account transfers (`L[High-Yield Savings]`), and cleared/pending statuses.
- [`examples/credit_card_splits.qif`](examples/credit_card_splits.qif) — Credit card statement using Quicken apostrophe dates (`12/03'26`), multi-way split transactions (`S`/`E`/`$`), and checking autopay transfer.
- [`examples/investment_portfolio.qif`](examples/investment_portfolio.qif) — Brokerage portfolio (`!Type:Invst`) with `Buy`, `Sell`, and `Div` actions, share prices (`I`), quantities (`Q`), and commissions (`O`).

## Native CLI (`cmd/main`, v0.6.0+)

`cmd/main` compiles to a standalone native CLI executable supporting file and stdin (`-`) workflows:

```bash
# Validate QIF integrity (exits with code 1 on errors)
moon run cmd/main --target native -- --check examples/bank_statement.qif

# Print document stats, monthly totals, and category breakdown
moon run cmd/main --target native -- --stats examples/bank_statement.qif

# Detect inter-account transfers
moon run cmd/main --target native -- --transfers examples/bank_statement.qif

# Convert to Beancount / Ledger / JSON / CSV / Canonical QIF with dedup & date sorting
moon run cmd/main --target native -- --to beancount --dedup --sort examples/credit_card_splits.qif
moon run cmd/main --target native -- --to ledger examples/credit_card_splits.qif -o out.ledger
moon run cmd/main --target native -- --to json examples/investment_portfolio.qif

# Pipe via stdin ('-')
cat examples/bank_statement.qif | moon run cmd/main --target native -- --check -
```

## Interactive Web Playground (`web/index.html`)

**QIF Studio** is a 100% client-side browser playground powered directly by MoonBit compiled to JavaScript (`cmd/web` -> `web/qif_web.js`):

- Live QIF editor with built-in presets (Bank Statement, Credit Card Splits, Investment Portfolio, Diagnostics & Dedup Demo) and `.qif` file upload
- Instant conversion to **Beancount**, **Ledger**, **JSON**, **CSV**, and **Canonical QIF** with **Deduplicate** and **Sort by Date** toggles
- Real-time fixed-point financial validation, KPI stats, transfer detection, and Copy / Download export

Rebuild the JS bundle and serve locally:

```bash
moon build cmd/web --target js --release
cp _build/js/release/build/cmd/web/web.js web/qif_web.js
python3 -m http.server -d web 8080
```

## Development & Testing

```bash
moon check --deny-warn
moon test --target all
moon info
moon fmt
```

## License

Apache-2.0. See [LICENSE](LICENSE).
