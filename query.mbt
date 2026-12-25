///|
/// Chronologically compare two `QifDate` values: negative if `self < other`,
/// `0` if equal, positive if `self > other`.
pub fn QifDate::compare(self : QifDate, other : QifDate) -> Int32 {
  if self.year != other.year {
    self.year - other.year
  } else if self.month != other.month {
    self.month - other.month
  } else {
    self.day - other.day
  }
}

///|
/// Structured filter criteria for querying transactions in a `QifDocument`.
#derive(Eq, Debug)
pub(all) struct TransactionFilter {
  section : SectionType?
  account_name : String?
  category_prefix : String?
  payee_contains : String?
  start_date : QifDate?
  end_date : QifDate?
  min_amount : Money?
  max_amount : Money?
  cleared : ClearedStatus?
}

///|
/// Construct an empty `TransactionFilter` that matches every transaction.
pub fn TransactionFilter::all() -> TransactionFilter {
  {
    section: None,
    account_name: None,
    category_prefix: None,
    payee_contains: None,
    start_date: None,
    end_date: None,
    min_amount: None,
    max_amount: None,
    cleared: None,
  }
}

///|
fn tx_matches_category_prefix(tx : Transaction, prefix_lower : String) -> Bool {
  if tx.category.to_lower().has_prefix(prefix_lower) {
    return true
  }
  for sp in tx.splits {
    if sp.category.to_lower().has_prefix(prefix_lower) {
      return true
    }
  }
  false
}

///|
/// Filter transactions in `doc` according to `filter`.
pub fn filter_transactions(
  doc : QifDocument,
  filter : TransactionFilter,
) -> Array[Transaction] {
  let out : Array[Transaction] = []
  for tx in doc.transactions {
    match filter.section {
      Some(sec) => if tx.section != sec { continue }
      None => ()
    }
    match filter.account_name {
      Some(acc) =>
        if tx.account_name.to_lower() != acc.trim().to_lower().to_owned() {
          continue
        }
      None => ()
    }
    match filter.category_prefix {
      Some(pref) =>
        if !tx_matches_category_prefix(tx, pref.trim().to_lower().to_owned()) {
          continue
        }
      None => ()
    }
    match filter.payee_contains {
      Some(needle) =>
        if !tx.payee.to_lower().contains(needle.trim().to_lower()) {
          continue
        }
      None => ()
    }
    match filter.start_date {
      Some(sd) =>
        match tx.date {
          Some(d) => if d.compare(sd) < 0 { continue }
          None => continue
        }
      None => ()
    }
    match filter.end_date {
      Some(ed) =>
        match tx.date {
          Some(d) => if d.compare(ed) > 0 { continue }
          None => continue
        }
      None => ()
    }
    match filter.min_amount {
      Some(min_m) =>
        match tx.amount {
          Some(m) => if m.cents < min_m.cents { continue }
          None => continue
        }
      None => ()
    }
    match filter.max_amount {
      Some(max_m) =>
        match tx.amount {
          Some(m) => if m.cents > max_m.cents { continue }
          None => continue
        }
      None => ()
    }
    match filter.cleared {
      Some(c) => if tx.cleared != c { continue }
      None => ()
    }
    out.push(tx)
  }
  out
}

///|
/// Return a new array of transactions sorted chronologically by date
/// (transactions without dates are placed at the end, preserving relative order).
pub fn sort_by_date(txs : Array[Transaction]) -> Array[Transaction] {
  let copy : Array[Transaction] = []
  for tx in txs {
    copy.push(tx)
  }
  // Stable insertion sort preserves original order for equal dates
  let n = copy.length()
  let mut i = 1
  while i < n {
    let key = copy[i]
    let mut j = i - 1
    while j >= 0 {
      let should_swap = match (copy[j].date, key.date) {
        (Some(dj), Some(dk)) => dj.compare(dk) > 0
        (None, Some(_)) => true
        _ => false
      }
      if should_swap {
        copy[j + 1] = copy[j]
        j = j - 1
      } else {
        break
      }
    }
    copy[j + 1] = key
    i = i + 1
  }
  copy
}

///|
/// Monthly aggregated income, expense, and net cashflow summary.
#derive(Eq, Debug)
pub(all) struct MonthlySummary {
  year : Int32
  month : Int32
  count : Int32
  income : Money
  expense : Money
  net : Money
}

///|
priv struct MonthAccum {
  year : Int32
  month : Int32
  mut count : Int32
  mut income : Int64
  mut expense : Int64
}

///|
/// Aggregate transactions by calendar month (`YYYY-MM`), sorted chronologically.
/// Transactions without a valid date are skipped.
pub fn summarize_by_month(doc : QifDocument) -> Array[MonthlySummary] {
  let table : Map[Int32, MonthAccum] = Map([])
  let keys : Array[Int32] = []
  for tx in doc.transactions {
    let d = match tx.date {
      Some(date) => date
      None => continue
    }
    let amt = match tx.amount {
      Some(m) => m
      None => continue
    }
    let ym = d.year * 100 + d.month
    let acc = match table.get(ym) {
      Some(existing) => existing
      None => {
        let fresh : MonthAccum = {
          year: d.year,
          month: d.month,
          count: 0,
          income: 0L,
          expense: 0L,
        }
        table.set(ym, fresh)
        keys.push(ym)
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
  keys.sort()
  let out : Array[MonthlySummary] = []
  for ym in keys {
    match table.get(ym) {
      Some(acc) =>
        out.push({
          year: acc.year,
          month: acc.month,
          count: acc.count,
          income: Money::from_cents(acc.income),
          expense: Money::from_cents(acc.expense),
          net: Money::from_cents(acc.income - acc.expense),
        })
      None => ()
    }
  }
  out
}

///|
/// Per-security cashflow and commission summary for `!Type:Invst` transactions.
#derive(Eq, Debug)
pub(all) struct InvestmentSummary {
  security : String
  buy_count : Int32
  sell_count : Int32
  dividend_count : Int32
  total_commission : Money
  net_cashflow : Money
}

///|
priv struct InvstAccum {
  mut buy_count : Int32
  mut sell_count : Int32
  mut dividend_count : Int32
  mut total_commission : Int64
  mut net_cashflow : Int64
}

///|
/// Aggregate `!Type:Invst` investment records by security symbol/name.
pub fn summarize_investments(doc : QifDocument) -> Array[InvestmentSummary] {
  let table : Map[String, InvstAccum] = Map([])
  let order : Array[String] = []
  for tx in doc.transactions {
    if tx.section != Invst {
      continue
    }
    let sec = if tx.security.trim().length() == 0 {
      "(Unknown Security)"
    } else {
      tx.security.trim().to_owned()
    }
    let acc = match table.get(sec) {
      Some(existing) => existing
      None => {
        let fresh : InvstAccum = {
          buy_count: 0,
          sell_count: 0,
          dividend_count: 0,
          total_commission: 0L,
          net_cashflow: 0L,
        }
        table.set(sec, fresh)
        order.push(sec)
        fresh
      }
    }
    let act = tx.action.trim().to_lower()
    let amt_cents = match tx.amount {
      Some(m) => m.cents
      None => 0L
    }
    if act.has_prefix("buy") {
      acc.buy_count = acc.buy_count + 1
      let abs_amt = if amt_cents < 0L { -amt_cents } else { amt_cents }
      acc.net_cashflow = acc.net_cashflow - abs_amt
    } else if act.has_prefix("sell") {
      acc.sell_count = acc.sell_count + 1
      let abs_amt = if amt_cents < 0L { -amt_cents } else { amt_cents }
      acc.net_cashflow = acc.net_cashflow + abs_amt
    } else if act.has_prefix("div") {
      acc.dividend_count = acc.dividend_count + 1
      let abs_amt = if amt_cents < 0L { -amt_cents } else { amt_cents }
      acc.net_cashflow = acc.net_cashflow + abs_amt
    } else {
      acc.net_cashflow = acc.net_cashflow + amt_cents
    }
    match tx.commission {
      Some(c) => acc.total_commission = acc.total_commission + c.cents
      None => ()
    }
  }
  let out : Array[InvestmentSummary] = []
  for sec in order {
    match table.get(sec) {
      Some(acc) =>
        out.push({
          security: sec,
          buy_count: acc.buy_count,
          sell_count: acc.sell_count,
          dividend_count: acc.dividend_count,
          total_commission: Money::from_cents(acc.total_commission),
          net_cashflow: Money::from_cents(acc.net_cashflow),
        })
      None => ()
    }
  }
  out
}

///|
/// Return a new `QifDocument` with duplicate transactions removed (keeping the
/// first occurrence of each deterministic fingerprint).
pub fn deduplicate(doc : QifDocument) -> QifDocument {
  let seen : Map[String, Bool] = Map([])
  let unique_txs : Array[Transaction] = []
  for tx in doc.transactions {
    let fp = transaction_fingerprint(tx)
    if seen.get(fp) is None {
      seen.set(fp, true)
      unique_txs.push(tx)
    }
  }
  {
    accounts: doc.accounts,
    categories: doc.categories,
    transactions: unique_txs,
  }
}
