///|
/// Export all transactions in `doc` to Ledger / hledger plain-text accounting format.
/// Supports split transactions, `[Account]` transfers, cleared flags (`*` / `!`),
/// and exact fixed-point `Int64` cents amounts.
pub fn to_ledger(
  doc : QifDocument,
  default_account~ : String = "Assets:Bank:Checking",
  currency~ : String = "$",
) -> String {
  let out = StringBuilder()
  for i, tx in doc.transactions {
    if i > 0 {
      out.write_char('\n')
    }
    let date_s = match tx.date {
      Some(d) => pad4(d.year) + "/" + pad2(d.month) + "/" + pad2(d.day)
      None => "1970/01/01"
    }
    let flag = match tx.cleared {
      Cleared | Reconciled => " * "
      _ => " ! "
    }
    let payee = if tx.payee.trim().length() > 0 {
      tx.payee.trim().to_owned()
    } else {
      "Unknown Payee"
    }
    out.write_string(date_s + flag + payee + "\n")
    if tx.memo.trim().length() > 0 {
      out.write_string("    ; " + tx.memo.trim().to_owned() + "\n")
    }
    let main_acc = if tx.account_name.length() > 0 {
      "Assets:" + sanitize_beancount_segment(tx.account_name)
    } else {
      default_account
    }
    let amt = match tx.amount {
      Some(m) => m
      None => Money::zero()
    }
    out.write_string(
      "    " + main_acc + "    " + currency + amt.format() + "\n",
    )
    if tx.splits.length() > 0 {
      for sp in tx.splits {
        let sp_amt = match sp.amount {
          Some(m) => m
          None => Money::zero()
        }
        let offset = sp_amt.neg()
        let acc = category_to_beancount_account(sp.category, sp_amt.cents > 0L)
        out.write_string(
          "    " + acc + "    " + currency + offset.format() + "\n",
        )
      }
    } else {
      let offset = amt.neg()
      let acc = category_to_beancount_account(tx.category, amt.cents > 0L)
      out.write_string(
        "    " + acc + "    " + currency + offset.format() + "\n",
      )
    }
  }
  out.to_string()
}

///|
/// Return all transactions that represent inter-account transfers (`L[Account]`
/// or split categories using `[Account]` transfer notation).
pub fn find_transfers(doc : QifDocument) -> Array[Transaction] {
  let out : Array[Transaction] = []
  for tx in doc.transactions {
    let cat = tx.category.trim().to_owned()
    let mut is_transfer = cat.has_prefix("[") &&
      cat.has_suffix("]") &&
      cat.length() >= 3
    if !is_transfer {
      for sp in tx.splits {
        let sc = sp.category.trim().to_owned()
        if sc.has_prefix("[") && sc.has_suffix("]") && sc.length() >= 3 {
          is_transfer = true
          break
        }
      }
    }
    if is_transfer {
      out.push(tx)
    }
  }
  out
}
