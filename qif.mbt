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
