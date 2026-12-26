///|
/// Statement reconciliation report comparing opening balance + transactions
/// against an expected statement closing balance.
#derive(Eq, Debug)
pub(all) struct ReconciliationReport {
  account_name : String
  opening_balance : Money
  expected_closing : Money
  computed_closing : Money
  cleared_closing : Money
  discrepancy : Money
  cleared_discrepancy : Money
  is_balanced : Bool
  is_cleared_balanced : Bool
  transaction_count : Int32
  cleared_count : Int32
  uncleared_count : Int32
}

///|
/// Aggregated spending and income summary for a normalized payee/merchant.
#derive(Eq, Debug)
pub(all) struct PayeeSummary {
  payee : String
  count : Int32
  income : Money
  expense : Money
  net : Money
}

///|
/// Merge multiple `QifDocument`s (e.g. monthly bank exports) into one unified document.
/// Accounts and categories are deduplicated by name; when `deduplicate_txs` is true
/// (default), overlapping duplicate transactions are removed using deterministic fingerprints.
pub fn merge_documents(
  docs : Array[QifDocument],
  deduplicate_txs~ : Bool = true,
) -> QifDocument {
  let seen_acc : Map[String, Bool] = Map([])
  let seen_cat : Map[String, Bool] = Map([])
  let accounts : Array[AccountRecord] = []
  let categories : Array[CategoryRecord] = []
  let transactions : Array[Transaction] = []

  for doc in docs {
    for acc in doc.accounts {
      let key = acc.name.trim().to_lower().to_owned()
      if key.length() == 0 || seen_acc.get(key) is None {
        if key.length() > 0 {
          seen_acc.set(key, true)
        }
        accounts.push(acc)
      }
    }
    for cat in doc.categories {
      let key = cat.name.trim().to_lower().to_owned()
      if key.length() == 0 || seen_cat.get(key) is None {
        if key.length() > 0 {
          seen_cat.set(key, true)
        }
        categories.push(cat)
      }
    }
    for tx in doc.transactions {
      transactions.push(tx)
    }
  }
  let merged : QifDocument = { accounts, categories, transactions, }
  if deduplicate_txs {
    deduplicate(merged)
  } else {
    merged
  }
}

///|
/// Reconcile an account's transactions against opening and expected closing balances
/// using exact fixed-point `Int64` cents arithmetic.
/// If `account_name` is empty, all transactions in `doc` are included.
pub fn reconcile_account(
  doc : QifDocument,
  opening_balance : Money,
  expected_closing : Money,
  account_name~ : String = "",
) -> ReconciliationReport {
  let target = account_name.trim().to_lower().to_owned()
  let mut all_delta = 0L
  let mut cleared_delta = 0L
  let mut tx_count = 0
  let mut cleared_count = 0
  let mut uncleared_count = 0

  for tx in doc.transactions {
    if target.length() > 0 &&
      tx.account_name.trim().to_lower().to_owned() != target {
      continue
    }
    let cents = match tx.amount {
      Some(m) => m.cents
      None => 0L
    }
    tx_count = tx_count + 1
    all_delta = all_delta + cents
    match tx.cleared {
      Cleared | Reconciled => {
        cleared_count = cleared_count + 1
        cleared_delta = cleared_delta + cents
      }
      _ => uncleared_count = uncleared_count + 1
    }
  }

  let computed = Money::from_cents(opening_balance.cents + all_delta)
  let cleared_close = Money::from_cents(opening_balance.cents + cleared_delta)
  let diff = computed.sub(expected_closing)
  let cleared_diff = cleared_close.sub(expected_closing)

  {
    account_name,
    opening_balance,
    expected_closing,
    computed_closing: computed,
    cleared_closing: cleared_close,
    discrepancy: diff,
    cleared_discrepancy: cleared_diff,
    is_balanced: diff.is_zero(),
    is_cleared_balanced: cleared_diff.is_zero(),
    transaction_count: tx_count,
    cleared_count,
    uncleared_count,
  }
}

///|
priv struct PayeeAccum {
  display_name : String
  mut count : Int32
  mut income : Int64
  mut expense : Int64
}

///|
/// Aggregate transactions by normalized payee/merchant name, sorted by total
/// absolute volume descending (largest merchants first).
pub fn summarize_by_payee(doc : QifDocument) -> Array[PayeeSummary] {
  let table : Map[String, PayeeAccum] = Map([])
  let keys : Array[String] = []
  for tx in doc.transactions {
    let amt = match tx.amount {
      Some(m) => m
      None => continue
    }
    let trimmed = tx.payee.trim().to_owned()
    let display = if trimmed.length() == 0 {
      "(Unknown Payee)"
    } else {
      trimmed
    }
    let key = display.to_lower()
    let acc = match table.get(key) {
      Some(existing) => existing
      None => {
        let fresh : PayeeAccum = {
          display_name: display,
          count: 0,
          income: 0L,
          expense: 0L,
        }
        table.set(key, fresh)
        keys.push(key)
        fresh
      }
    }
    acc.count = acc.count + 1
    if amt.cents >= 0L {
      acc.income = acc.income + amt.cents
    } else {
      acc.expense = acc.expense + -amt.cents
    }
  }

  let out : Array[PayeeSummary] = []
  for k in keys {
    match table.get(k) {
      Some(acc) =>
        out.push({
          payee: acc.display_name,
          count: acc.count,
          income: Money::from_cents(acc.income),
          expense: Money::from_cents(acc.expense),
          net: Money::from_cents(acc.income - acc.expense),
        })
      None => ()
    }
  }
  // Stable insertion sort by total volume (income + expense) descending
  let n = out.length()
  let mut i = 1
  while i < n {
    let cur = out[i]
    let cur_vol = cur.income.cents + cur.expense.cents
    let mut j = i - 1
    while j >= 0 {
      let prev_vol = out[j].income.cents + out[j].expense.cents
      if prev_vol < cur_vol {
        out[j + 1] = out[j]
        j = j - 1
      } else {
        break
      }
    }
    out[j + 1] = cur
    i = i + 1
  }
  out
}
