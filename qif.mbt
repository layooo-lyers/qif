///|
/// Parse a QIF document and run financial integrity validation in one call,
/// combining parser diagnostics and validation diagnostics.
pub fn parse_and_validate(
  input : String,
  date_order~ : DateOrder = MDY,
) -> ParseResult {
  let res = parse(input, date_order~)
  let val_diags = validate(res.document)
  let all_diags : Array[Diagnostic] = []
  for d in res.diagnostics {
    all_diags.push(d)
  }
  for d in val_diags {
    all_diags.push(d)
  }
  { document: res.document, diagnostics: all_diags, }
}

///|
/// High-level overview statistics for a `QifDocument`.
#derive(Eq, Debug)
pub(all) struct DocumentStats {
  account_count : Int32
  category_count : Int32
  transaction_count : Int32
  split_transaction_count : Int32
  total_income : Money
  total_expense : Money
  net_total : Money
}

///|
/// Compute overall document counts and exact fixed-point cashflow totals.
pub fn QifDocument::stats(self : QifDocument) -> DocumentStats {
  let mut split_tx = 0
  let mut inc = 0L
  let mut exp = 0L
  for tx in self.transactions {
    if tx.splits.length() > 0 {
      split_tx = split_tx + 1
    }
    match tx.amount {
      Some(m) =>
        if m.cents >= 0L {
          inc = inc + m.cents
        } else {
          exp = exp + -m.cents
        }
      None => ()
    }
  }
  {
    account_count: self.accounts.length(),
    category_count: self.categories.length(),
    transaction_count: self.transactions.length(),
    split_transaction_count: split_tx,
    total_income: Money::from_cents(inc),
    total_expense: Money::from_cents(exp),
    net_total: Money::from_cents(inc - exp),
  }
}
