///|
fn is_ascii_digit(ch : Char) -> Bool {
  ch >= '0' && ch <= '9'
}

///|
fn parse_uint_str(s : String) -> Int32? {
  let trimmed = s.trim().to_owned()
  if trimmed.length() == 0 {
    return None
  }
  let mut acc = 0
  for ch in trimmed {
    if !is_ascii_digit(ch) {
      return None
    }
    acc = acc * 10 + (ch.to_int() - '0'.to_int())
  }
  Some(acc)
}

///|
fn expand_two_digit_year(y : Int32, has_apostrophe : Bool) -> Int32 {
  if y >= 100 {
    y
  } else if has_apostrophe {
    2000 + y
  } else if y >= 70 {
    1900 + y
  } else {
    2000 + y
  }
}

///|
/// Parse a QIF date string supporting `MM/DD/YYYY`, `DD/MM/YYYY`, `YYYY-MM-DD`,
/// 2-digit years, and classic Quicken Y2K apostrophe years (e.g. `12/24'26`, `3/ 5' 6`).
pub fn parse_date(raw : String, order~ : DateOrder = MDY) -> QifDate? {
  let s = raw.trim().to_owned()
  if s.length() == 0 {
    return None
  }
  let parts : Array[String] = []
  let buf = StringBuilder()
  let mut has_apostrophe = false
  let mut has_dash = false
  let mut has_slash = false
  for ch in s {
    if ch == '/' || ch == '-' || ch == '.' || ch == '\'' {
      if ch == '\'' {
        has_apostrophe = true
      } else if ch == '-' {
        has_dash = true
      } else if ch == '/' {
        has_slash = true
      }
      parts.push(buf.to_string().trim().to_owned())
      buf.reset()
    } else if ch == ' ' {
      // Allow spaces inside Quicken date tokens like " 3/ 5' 6"
      continue
    } else if is_ascii_digit(ch) {
      buf.write_char(ch)
    } else {
      return None
    }
  }
  parts.push(buf.to_string().trim().to_owned())
  if parts.length() != 3 {
    return None
  }
  let a = match parse_uint_str(parts[0]) {
    Some(v) => v
    None => return None
  }
  let b = match parse_uint_str(parts[1]) {
    Some(v) => v
    None => return None
  }
  let c = match parse_uint_str(parts[2]) {
    Some(v) => v
    None => return None
  }
  // Auto-detect ISO YYYY-MM-DD when first part is 4 digits
  let candidate : QifDate = if parts[0].length() == 4 &&
    (has_dash || !has_slash) {
    { year: a, month: b, day: c, }
  } else {
    match order {
      MDY =>
        { year: expand_two_digit_year(c, has_apostrophe), month: a, day: b, }
      DMY =>
        { year: expand_two_digit_year(c, has_apostrophe), month: b, day: a, }
      YMD =>
        { year: expand_two_digit_year(a, has_apostrophe), month: b, day: c, }
    }
  }
  if candidate.is_valid() {
    Some(candidate)
  } else {
    None
  }
}

///|
/// Parse a QIF monetary amount string into exact fixed-point `Money` (cents).
/// Supports leading/trailing signs, `$` currency prefix, thousands separators `,`,
/// accounting parentheses `(12.34)`, and up to 2 decimal places (extra digits rounded half-up).
pub fn parse_money(raw : String) -> Money? {
  let mut s = raw.trim().to_owned()
  if s.length() == 0 {
    return None
  }
  let mut neg = false
  // Handle accounting parentheses: (123.45)
  if s.has_prefix("(") && s.has_suffix(")") && s.length() >= 3 {
    neg = true
    s = s.clamped_view(start=1, end=s.length() - 1).trim().to_owned()
  }
  // Strip leading sign or currency symbol in any order (e.g. -$12.34 or $-12.34)
  let mut idx = 0
  let chars = s.to_array()
  let len = chars.length()
  while idx < len {
    let ch = chars[idx]
    if ch == '-' {
      neg = !neg
      idx = idx + 1
    } else if ch == '+' || ch == '$' || ch == ' ' {
      idx = idx + 1
    } else {
      break
    }
  }
  if idx >= len {
    return None
  }
  let mut major : Int64 = 0L
  let mut saw_digit = false
  let mut in_frac = false
  let frac_digits : Array[Int32] = []
  while idx < len {
    let ch = chars[idx]
    if ch == ',' {
      if in_frac {
        return None
      }
      idx = idx + 1
      continue
    }
    if ch == '.' {
      if in_frac {
        return None
      }
      in_frac = true
      idx = idx + 1
      continue
    }
    if is_ascii_digit(ch) {
      saw_digit = true
      let d = ch.to_int() - '0'.to_int()
      if in_frac {
        frac_digits.push(d)
      } else {
        major = major * 10L + d.to_int64()
      }
      idx = idx + 1
    } else {
      return None
    }
  }
  if !saw_digit {
    return None
  }
  let d1 = if frac_digits.length() >= 1 { frac_digits[0] } else { 0 }
  let d2 = if frac_digits.length() >= 2 { frac_digits[1] } else { 0 }
  let mut cents = major * 100L + (d1 * 10 + d2).to_int64()
  if frac_digits.length() >= 3 && frac_digits[2] >= 5 {
    cents = cents + 1L
  }
  let signed = if neg { -cents } else { cents }
  Some({ cents: signed, })
}

///|
fn parse_section_header(raw_line : String) -> SectionType? {
  let s = raw_line.trim().to_owned()
  if !s.has_prefix("!") {
    return None
  }
  let body = s.clamped_view(start=1).trim().to_owned()
  let lower = body.to_lower()
  if lower == "account" {
    return Some(Account)
  }
  if lower.has_prefix("type:") {
    let rest = body.clamped_view(start=5).trim().to_owned()
    let rlow = rest.to_lower()
    if rlow == "bank" {
      Some(Bank)
    } else if rlow == "ccard" {
      Some(CCard)
    } else if rlow == "cash" {
      Some(Cash)
    } else if rlow == "oth a" {
      Some(OthA)
    } else if rlow == "oth l" {
      Some(OthL)
    } else if rlow == "invst" {
      Some(Invst)
    } else if rlow == "cat" {
      Some(Cat)
    } else {
      Some(Unknown(rest))
    }
  } else {
    // Ignore control directives like !Option:AutoSwitch / !Clear:AutoSwitch
    None
  }
}

///|
fn parse_cleared(raw : String) -> ClearedStatus {
  let s = raw.trim().to_owned()
  if s.length() == 0 {
    Unclear
  } else if s == "*" || s == "c" || s == "C" {
    Cleared
  } else if s == "X" || s == "x" || s == "R" || s == "r" {
    Reconciled
  } else {
    Unknown(s)
  }
}

///|
fn split_lines(input : String) -> Array[String] {
  let cleaned = if input.has_prefix("\u{feff}") {
    input.clamped_view(start=1).to_owned()
  } else {
    input
  }
  let lines : Array[String] = []
  let buf = StringBuilder()
  let chars = cleaned.to_array()
  let len = chars.length()
  let mut i = 0
  while i < len {
    let ch = chars[i]
    if ch == '\r' {
      lines.push(buf.to_string())
      buf.reset()
      if i + 1 < len && chars[i + 1] == '\n' {
        i = i + 2
      } else {
        i = i + 1
      }
    } else if ch == '\n' {
      lines.push(buf.to_string())
      buf.reset()
      i = i + 1
    } else {
      buf.write_char(ch)
      i = i + 1
    }
  }
  lines.push(buf.to_string())
  lines
}

///|
priv struct TxBuilder {
  section : SectionType
  account_name : String
  mut date : QifDate?
  mut amount : Money?
  mut u_amount : Money?
  mut payee : String
  mut memo : String
  mut category : String
  mut number : String
  mut cleared : ClearedStatus
  address : Array[String]
  splits : Array[SplitItem]
  mut cur_split_cat : String?
  mut cur_split_memo : String
  mut cur_split_amt : Money?
  mut cur_split_line : Int32
  mut security : String
  mut action : String
  mut price : Money?
  mut quantity : String
  mut commission : Money?
  start_line : Int32
  mut has_fields : Bool
}

///|
fn TxBuilder::new(
  section : SectionType,
  account_name : String,
  start_line : Int32,
) -> TxBuilder {
  {
    section,
    account_name,
    date: None,
    amount: None,
    u_amount: None,
    payee: "",
    memo: "",
    category: "",
    number: "",
    cleared: Unclear,
    address: [],
    splits: [],
    cur_split_cat: None,
    cur_split_memo: "",
    cur_split_amt: None,
    cur_split_line: 0,
    security: "",
    action: "",
    price: None,
    quantity: "",
    commission: None,
    start_line,
    has_fields: false,
  }
}

///|
fn TxBuilder::flush_split(self : TxBuilder) -> Unit {
  match self.cur_split_cat {
    Some(cat) => {
      self.splits.push({
        category: cat,
        memo: self.cur_split_memo,
        amount: self.cur_split_amt,
        line: self.cur_split_line,
      })
      self.cur_split_cat = None
      self.cur_split_memo = ""
      self.cur_split_amt = None
      self.cur_split_line = 0
    }
    None =>
      if self.cur_split_memo.length() > 0 || self.cur_split_amt is Some(_) {
        self.splits.push({
          category: "",
          memo: self.cur_split_memo,
          amount: self.cur_split_amt,
          line: self.cur_split_line,
        })
        self.cur_split_memo = ""
        self.cur_split_amt = None
        self.cur_split_line = 0
      }
  }
}

///|
fn TxBuilder::build(self : TxBuilder) -> Transaction {
  self.flush_split()
  {
    section: self.section,
    account_name: self.account_name,
    date: self.date,
    amount: self.amount,
    u_amount: self.u_amount,
    payee: self.payee,
    memo: self.memo,
    category: self.category,
    number: self.number,
    cleared: self.cleared,
    address: self.address,
    splits: self.splits,
    security: self.security,
    action: self.action,
    price: self.price,
    quantity: self.quantity,
    commission: self.commission,
    start_line: self.start_line,
  }
}

///|
priv struct AccBuilder {
  mut name : String
  mut account_type : String
  mut description : String
  mut credit_limit : Money?
  mut statement_balance : Money?
  mut statement_date : QifDate?
  start_line : Int32
  mut has_fields : Bool
}

///|
fn AccBuilder::new(start_line : Int32) -> AccBuilder {
  {
    name: "",
    account_type: "",
    description: "",
    credit_limit: None,
    statement_balance: None,
    statement_date: None,
    start_line,
    has_fields: false,
  }
}

///|
priv struct CatBuilder {
  mut name : String
  mut description : String
  mut tax_related : Bool
  mut is_income : Bool
  mut is_expense : Bool
  mut budget_amount : Money?
  mut tax_schedule : String
  start_line : Int32
  mut has_fields : Bool
}

///|
fn CatBuilder::new(start_line : Int32) -> CatBuilder {
  {
    name: "",
    description: "",
    tax_related: false,
    is_income: false,
    is_expense: false,
    budget_amount: None,
    tax_schedule: "",
    start_line,
    has_fields: false,
  }
}

///|
/// Parse a QIF text document using a single-pass line state machine.
/// Never panics on malformed input; collects line-accurate `Diagnostic` items instead.
pub fn parse(input : String, date_order~ : DateOrder = MDY) -> ParseResult {
  let lines = split_lines(input)
  let accounts : Array[AccountRecord] = []
  let categories : Array[CategoryRecord] = []
  let transactions : Array[Transaction] = []
  let diagnostics : Array[Diagnostic] = []

  let mut cur_section : SectionType? = None
  let mut cur_account_name = ""
  let mut tx_builder : TxBuilder? = None
  let mut acc_builder : AccBuilder? = None
  let mut cat_builder : CatBuilder? = None

  for idx, raw_line in lines {
    let line_no = idx + 1
    let trimmed = raw_line.trim().to_owned()
    if trimmed.length() == 0 {
      continue
    }

    // Header or directive line starting with '!'
    if trimmed.has_prefix("!") {
      // Warn if a previous record was never terminated with '^'
      match tx_builder {
        Some(tb) =>
          if tb.has_fields {
            diagnostics.push({
              severity: Warning,
              code: "UNTERMINATED_RECORD",
              line: tb.start_line,
              message: "Transaction record starting at line " +
              tb.start_line.to_string() +
              " was not terminated with '^' before next section header.",
            })
            transactions.push(tb.build())
          }
        None => ()
      }
      tx_builder = None
      match acc_builder {
        Some(ab) =>
          if ab.has_fields {
            diagnostics.push({
              severity: Warning,
              code: "UNTERMINATED_RECORD",
              line: ab.start_line,
              message: "Account record was not terminated with '^' before next section header.",
            })
            if ab.name.length() > 0 {
              cur_account_name = ab.name
            }
            accounts.push({
              name: ab.name,
              account_type: ab.account_type,
              description: ab.description,
              credit_limit: ab.credit_limit,
              statement_balance: ab.statement_balance,
              statement_date: ab.statement_date,
              start_line: ab.start_line,
            })
          }
        None => ()
      }
      acc_builder = None
      match cat_builder {
        Some(cb) =>
          if cb.has_fields {
            categories.push({
              name: cb.name,
              description: cb.description,
              tax_related: cb.tax_related,
              is_income: cb.is_income,
              is_expense: cb.is_expense,
              budget_amount: cb.budget_amount,
              tax_schedule: cb.tax_schedule,
              start_line: cb.start_line,
            })
          }
        None => ()
      }
      cat_builder = None

      match parse_section_header(trimmed) {
        Some(sec) => cur_section = Some(sec)
        None => ()
      }
      continue
    }

    // Record terminator '^'
    if trimmed == "^" {
      match cur_section {
        Some(Account) => {
          match acc_builder {
            Some(ab) =>
              if ab.has_fields {
                if ab.name.length() > 0 {
                  cur_account_name = ab.name
                }
                accounts.push({
                  name: ab.name,
                  account_type: ab.account_type,
                  description: ab.description,
                  credit_limit: ab.credit_limit,
                  statement_balance: ab.statement_balance,
                  statement_date: ab.statement_date,
                  start_line: ab.start_line,
                })
              }
            None => ()
          }
          acc_builder = None
        }
        Some(Cat) => {
          match cat_builder {
            Some(cb) =>
              if cb.has_fields {
                categories.push({
                  name: cb.name,
                  description: cb.description,
                  tax_related: cb.tax_related,
                  is_income: cb.is_income,
                  is_expense: cb.is_expense,
                  budget_amount: cb.budget_amount,
                  tax_schedule: cb.tax_schedule,
                  start_line: cb.start_line,
                })
              }
            None => ()
          }
          cat_builder = None
        }
        Some(_) => {
          match tx_builder {
            Some(tb) => if tb.has_fields { transactions.push(tb.build()) }
            None => ()
          }
          tx_builder = None
        }
        None =>
          diagnostics.push({
            severity: Warning,
            code: "MISSING_SECTION_HEADER",
            line: line_no,
            message: "Encountered record terminator '^' before any '!Type:' header.",
          })
      }
      continue
    }

    // Ensure we have a section header; default to Bank with diagnostic if missing
    let active_section = match cur_section {
      Some(s) => s
      None => {
        diagnostics.push({
          severity: Error,
          code: "MISSING_SECTION_HEADER",
          line: line_no,
          message: "Data field encountered before any '!Type:' or '!Account' header; assuming !Type:Bank.",
        })
        cur_section = Some(Bank)
        Bank
      }
    }

    let chars = raw_line.to_array()
    let code_char = chars[0]
    let val = if raw_line.length() > 1 {
      raw_line.clamped_view(start=1).trim_end().to_owned()
    } else {
      ""
    }

    match active_section {
      Account => {
        let ab = match acc_builder {
          Some(existing) => existing
          None => {
            let fresh = AccBuilder::new(line_no)
            acc_builder = Some(fresh)
            fresh
          }
        }
        ab.has_fields = true
        match code_char {
          'N' => ab.name = val.trim().to_owned()
          'T' => ab.account_type = val.trim().to_owned()
          'D' => ab.description = val.trim().to_owned()
          'L' =>
            match parse_money(val) {
              Some(m) => ab.credit_limit = Some(m)
              None =>
                diagnostics.push({
                  severity: Error,
                  code: "INVALID_MONEY",
                  line: line_no,
                  message: "Invalid credit limit amount: " + val,
                })
            }
          '$' =>
            match parse_money(val) {
              Some(m) => ab.statement_balance = Some(m)
              None =>
                diagnostics.push({
                  severity: Error,
                  code: "INVALID_MONEY",
                  line: line_no,
                  message: "Invalid statement balance amount: " + val,
                })
            }
          '/' =>
            match parse_date(val, order=date_order) {
              Some(d) => ab.statement_date = Some(d)
              None =>
                diagnostics.push({
                  severity: Error,
                  code: "INVALID_DATE",
                  line: line_no,
                  message: "Invalid statement date: " + val,
                })
            }
          _ =>
            diagnostics.push({
              severity: Warning,
              code: "UNKNOWN_FIELD",
              line: line_no,
              message: "Unknown field code '" +
              code_char.to_string() +
              "' in !Account section.",
            })
        }
      }
      Cat => {
        let cb = match cat_builder {
          Some(existing) => existing
          None => {
            let fresh = CatBuilder::new(line_no)
            cat_builder = Some(fresh)
            fresh
          }
        }
        cb.has_fields = true
        match code_char {
          'N' => cb.name = val.trim().to_owned()
          'D' => cb.description = val.trim().to_owned()
          'T' => cb.tax_related = true
          'I' => cb.is_income = true
          'E' => cb.is_expense = true
          'B' =>
            match parse_money(val) {
              Some(m) => cb.budget_amount = Some(m)
              None =>
                diagnostics.push({
                  severity: Error,
                  code: "INVALID_MONEY",
                  line: line_no,
                  message: "Invalid budget amount: " + val,
                })
            }
          'R' => cb.tax_schedule = val.trim().to_owned()
          _ =>
            diagnostics.push({
              severity: Warning,
              code: "UNKNOWN_FIELD",
              line: line_no,
              message: "Unknown field code '" +
              code_char.to_string() +
              "' in !Type:Cat section.",
            })
        }
      }
      _ => {
        let tb = match tx_builder {
          Some(existing) => existing
          None => {
            let fresh = TxBuilder::new(
              active_section, cur_account_name, line_no,
            )
            tx_builder = Some(fresh)
            fresh
          }
        }
        tb.has_fields = true
        match code_char {
          'D' =>
            match parse_date(val, order=date_order) {
              Some(d) => tb.date = Some(d)
              None =>
                diagnostics.push({
                  severity: Error,
                  code: "INVALID_DATE",
                  line: line_no,
                  message: "Invalid transaction date: " + val,
                })
            }
          'T' =>
            match parse_money(val) {
              Some(m) => tb.amount = Some(m)
              None =>
                diagnostics.push({
                  severity: Error,
                  code: "INVALID_MONEY",
                  line: line_no,
                  message: "Invalid transaction amount (T): " + val,
                })
            }
          'U' =>
            match parse_money(val) {
              Some(m) => {
                tb.u_amount = Some(m)
                if tb.amount is None {
                  tb.amount = Some(m)
                }
              }
              None =>
                diagnostics.push({
                  severity: Error,
                  code: "INVALID_MONEY",
                  line: line_no,
                  message: "Invalid transaction amount (U): " + val,
                })
            }
          'P' => tb.payee = val.trim().to_owned()
          'M' => tb.memo = val.trim().to_owned()
          'L' => tb.category = val.trim().to_owned()
          'N' =>
            if active_section == Invst {
              tb.action = val.trim().to_owned()
            } else {
              tb.number = val.trim().to_owned()
            }
          'C' => tb.cleared = parse_cleared(val)
          'A' => tb.address.push(val.trim().to_owned())
          'S' => {
            tb.flush_split()
            tb.cur_split_cat = Some(val.trim().to_owned())
            tb.cur_split_line = line_no
          }
          'E' => {
            if tb.cur_split_line == 0 {
              tb.cur_split_line = line_no
            }
            tb.cur_split_memo = val.trim().to_owned()
          }
          '$' => {
            if tb.cur_split_line == 0 {
              tb.cur_split_line = line_no
            }
            match parse_money(val) {
              Some(m) => tb.cur_split_amt = Some(m)
              None =>
                diagnostics.push({
                  severity: Error,
                  code: "INVALID_MONEY",
                  line: line_no,
                  message: "Invalid split amount ($): " + val,
                })
            }
          }
          'Y' => tb.security = val.trim().to_owned()
          'I' =>
            match parse_money(val) {
              Some(m) => tb.price = Some(m)
              None =>
                diagnostics.push({
                  severity: Error,
                  code: "INVALID_MONEY",
                  line: line_no,
                  message: "Invalid investment price (I): " + val,
                })
            }
          'Q' => tb.quantity = val.trim().to_owned()
          'O' =>
            match parse_money(val) {
              Some(m) => tb.commission = Some(m)
              None =>
                diagnostics.push({
                  severity: Error,
                  code: "INVALID_MONEY",
                  line: line_no,
                  message: "Invalid commission amount (O): " + val,
                })
            }
          _ =>
            diagnostics.push({
              severity: Warning,
              code: "UNKNOWN_FIELD",
              line: line_no,
              message: "Unknown field code '" +
              code_char.to_string() +
              "' in transaction.",
            })
        }
      }
    }
  }

  // Handle EOF without trailing '^'
  match tx_builder {
    Some(tb) =>
      if tb.has_fields {
        diagnostics.push({
          severity: Warning,
          code: "UNTERMINATED_RECORD",
          line: tb.start_line,
          message: "Transaction record at end of file was not terminated with '^'.",
        })
        transactions.push(tb.build())
      }
    None => ()
  }
  match acc_builder {
    Some(ab) =>
      if ab.has_fields {
        diagnostics.push({
          severity: Warning,
          code: "UNTERMINATED_RECORD",
          line: ab.start_line,
          message: "Account record at end of file was not terminated with '^'.",
        })
        accounts.push({
          name: ab.name,
          account_type: ab.account_type,
          description: ab.description,
          credit_limit: ab.credit_limit,
          statement_balance: ab.statement_balance,
          statement_date: ab.statement_date,
          start_line: ab.start_line,
        })
      }
    None => ()
  }
  match cat_builder {
    Some(cb) =>
      if cb.has_fields {
        categories.push({
          name: cb.name,
          description: cb.description,
          tax_related: cb.tax_related,
          is_income: cb.is_income,
          is_expense: cb.is_expense,
          budget_amount: cb.budget_amount,
          tax_schedule: cb.tax_schedule,
          start_line: cb.start_line,
        })
      }
    None => ()
  }

  { document: { accounts, categories, transactions, }, diagnostics, }
}
