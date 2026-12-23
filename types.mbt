///|
/// Date component ordering used when parsing ambiguous slash/dash QIF dates.
#derive(Eq, Debug)
pub(all) enum DateOrder {
  MDY
  DMY
  YMD
}

///|
/// Calendar date parsed from a QIF `D` field.
#derive(Eq, Debug)
pub(all) struct QifDate {
  year : Int32
  month : Int32
  day : Int32
}

///|
/// Fixed-point monetary amount stored as integer minor units (cents) to avoid
/// IEEE-754 floating-point drift in financial calculations.
#derive(Eq, Debug)
pub(all) struct Money {
  cents : Int64
}

///|
/// QIF section header (`!Type:...` or `!Account`).
#derive(Eq, Debug)
pub(all) enum SectionType {
  Bank
  CCard
  Cash
  OthA
  OthL
  Invst
  Cat
  Account
  Unknown(String)
}

///|
/// Cleared/reconciled status from a QIF `C` field.
#derive(Eq, Debug)
pub(all) enum ClearedStatus {
  Unclear
  Cleared
  Reconciled
  Unknown(String)
}

///|
/// Diagnostic severity level.
#derive(Eq, Debug)
pub(all) enum Severity {
  Error
  Warning
}

///|
/// Line-accurate diagnostic emitted during parsing or financial validation.
#derive(Eq, Debug)
pub(all) struct Diagnostic {
  severity : Severity
  code : String
  line : Int32
  message : String
}

///|
/// One split line (`S` / `E` / `$`) inside a split transaction.
#derive(Eq, Debug)
pub(all) struct SplitItem {
  category : String
  memo : String
  amount : Money?
  line : Int32
}

///|
/// One financial transaction record in a QIF file.
#derive(Eq, Debug)
pub(all) struct Transaction {
  section : SectionType
  account_name : String
  date : QifDate?
  amount : Money?
  u_amount : Money?
  payee : String
  memo : String
  category : String
  number : String
  cleared : ClearedStatus
  address : Array[String]
  splits : Array[SplitItem]
  security : String
  action : String
  price : Money?
  quantity : String
  commission : Money?
  start_line : Int32
}

///|
/// Account metadata record from an `!Account` section.
#derive(Eq, Debug)
pub(all) struct AccountRecord {
  name : String
  account_type : String
  description : String
  credit_limit : Money?
  statement_balance : Money?
  statement_date : QifDate?
  start_line : Int32
}

///|
/// Category metadata record from a `!Type:Cat` section.
#derive(Eq, Debug)
pub(all) struct CategoryRecord {
  name : String
  description : String
  tax_related : Bool
  is_income : Bool
  is_expense : Bool
  budget_amount : Money?
  tax_schedule : String
  start_line : Int32
}

///|
/// Complete parsed QIF document containing accounts, categories, and transactions.
#derive(Eq, Debug)
pub(all) struct QifDocument {
  accounts : Array[AccountRecord]
  categories : Array[CategoryRecord]
  transactions : Array[Transaction]
}

///|
/// Output of `parse`, pairing the structured document with any diagnostics.
#derive(Eq, Debug)
pub(all) struct ParseResult {
  document : QifDocument
  diagnostics : Array[Diagnostic]
}

///|
/// Group of transactions sharing the same deterministic deduplication fingerprint.
#derive(Eq, Debug)
pub(all) struct DuplicateGroup {
  fingerprint : String
  indices : Array[Int32]
  lines : Array[Int32]
}

///|
/// Aggregated fixed-point income/expense totals for a single category.
#derive(Eq, Debug)
pub(all) struct CategorySummary {
  category : String
  count : Int32
  income : Money
  expense : Money
  net : Money
}

///|
/// Construct a `Money` value directly from integer cents.
pub fn Money::from_cents(cents : Int64) -> Money {
  { cents, }
}

///|
/// Return zero money (`0.00`).
pub fn Money::zero() -> Money {
  { cents: 0L, }
}

///|
/// Add two `Money` values with exact integer arithmetic.
pub fn Money::add(self : Money, other : Money) -> Money {
  { cents: self.cents + other.cents, }
}

///|
/// Subtract `other` from `self` with exact integer arithmetic.
pub fn Money::sub(self : Money, other : Money) -> Money {
  { cents: self.cents - other.cents, }
}

///|
/// Negate a `Money` value.
pub fn Money::neg(self : Money) -> Money {
  { cents: -self.cents, }
}

///|
/// Check whether the monetary amount is exactly zero.
pub fn Money::is_zero(self : Money) -> Bool {
  self.cents == 0L
}

///|
/// Format a `Money` value as canonical decimal string with 2 decimal places (e.g. `-12.34`).
pub fn Money::format(self : Money) -> String {
  let neg = self.cents < 0L
  let abs_cents = if neg { -self.cents } else { self.cents }
  let major = abs_cents / 100L
  let minor = abs_cents % 100L
  let minor_str = if minor < 10L {
    "0" + minor.to_string()
  } else {
    minor.to_string()
  }
  let prefix = if neg { "-" } else { "" }
  prefix + major.to_string() + "." + minor_str
}

///|
/// Return whether `year` is a Gregorian leap year.
pub fn is_leap_year(year : Int32) -> Bool {
  (year % 4 == 0 && year % 100 != 0) || year % 400 == 0
}

///|
/// Return the number of days in `(year, month)` or `0` if `month` is out of range.
pub fn days_in_month(year : Int32, month : Int32) -> Int32 {
  match month {
    1 | 3 | 5 | 7 | 8 | 10 | 12 => 31
    4 | 6 | 9 | 11 => 30
    2 => if is_leap_year(year) { 29 } else { 28 }
    _ => 0
  }
}

///|
/// Check whether a `QifDate` represents a valid Gregorian calendar date.
pub fn QifDate::is_valid(self : QifDate) -> Bool {
  if self.year < 1900 || self.year > 2199 {
    return false
  }
  let max_day = days_in_month(self.year, self.month)
  max_day > 0 && self.day >= 1 && self.day <= max_day
}

///|
fn pad2(n : Int32) -> String {
  if n < 10 {
    "0" + n.to_string()
  } else {
    n.to_string()
  }
}

///|
fn pad4(n : Int32) -> String {
  if n < 10 {
    "000" + n.to_string()
  } else if n < 100 {
    "00" + n.to_string()
  } else if n < 1000 {
    "0" + n.to_string()
  } else {
    n.to_string()
  }
}

///|
/// Format `QifDate` as ISO-8601 (`YYYY-MM-DD`).
pub fn QifDate::to_iso(self : QifDate) -> String {
  pad4(self.year) + "-" + pad2(self.month) + "-" + pad2(self.day)
}

///|
/// Format `QifDate` as canonical US QIF date (`MM/DD/YYYY`).
pub fn QifDate::to_qif(self : QifDate) -> String {
  pad2(self.month) + "/" + pad2(self.day) + "/" + pad4(self.year)
}

///|
/// Render a `SectionType` back to its QIF header line (e.g. `!Type:Bank`).
pub fn SectionType::to_header(self : SectionType) -> String {
  match self {
    Bank => "!Type:Bank"
    CCard => "!Type:CCard"
    Cash => "!Type:Cash"
    OthA => "!Type:Oth A"
    OthL => "!Type:Oth L"
    Invst => "!Type:Invst"
    Cat => "!Type:Cat"
    Account => "!Account"
    Unknown(s) => "!Type:" + s
  }
}

///|
/// Render a `ClearedStatus` to its QIF `C` field value.
pub fn ClearedStatus::to_qif_code(self : ClearedStatus) -> String {
  match self {
    Unclear => ""
    Cleared => "c"
    Reconciled => "R"
    Unknown(s) => s
  }
}
