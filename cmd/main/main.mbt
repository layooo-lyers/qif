///|
async fn write_stdout(text : String) -> Unit {
  @stdio.stdout.write(@utf8.encode(text)) catch {
    _ => ()
  }
}

///|
async fn write_stderr(text : String) -> Unit {
  @stdio.stderr.write(@utf8.encode(text)) catch {
    _ => ()
  }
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
fn format_diagnostics(diags : Array[@qif.Diagnostic]) -> String {
  let buf = StringBuilder()
  for d in diags {
    let sev = match d.severity {
      @qif.Severity::Error => "ERROR"
      @qif.Severity::Warning => "WARN"
    }
    buf.write_string("line ")
    buf.write_string(d.line.to_string())
    buf.write_string(": [")
    buf.write_string(sev)
    buf.write_string(" ")
    buf.write_string(d.code)
    buf.write_string("] ")
    buf.write_string(d.message)
    buf.write_char('\n')
  }
  buf.to_string()
}

///|
fn format_stats_report(
  doc : @qif.QifDocument,
  diags : Array[@qif.Diagnostic],
) -> String {
  let st = doc.stats()
  let dups = @qif.find_duplicates(doc)
  let buf = StringBuilder()
  buf.write_string("=== QIF Document Summary ===\n")
  buf.write_string("Accounts:           ")
  buf.write_string(st.account_count.to_string())
  buf.write_char('\n')
  buf.write_string("Categories:         ")
  buf.write_string(st.category_count.to_string())
  buf.write_char('\n')
  buf.write_string("Transactions:       ")
  buf.write_string(st.transaction_count.to_string())
  buf.write_string(" (")
  buf.write_string(st.split_transaction_count.to_string())
  buf.write_string(" with splits)\n")
  buf.write_string("Total Income:       ")
  buf.write_string(st.total_income.format())
  buf.write_char('\n')
  buf.write_string("Total Expense:      ")
  buf.write_string(st.total_expense.format())
  buf.write_char('\n')
  buf.write_string("Net Total:          ")
  buf.write_string(st.net_total.format())
  buf.write_char('\n')
  buf.write_string("Diagnostics:        ")
  buf.write_string(diags.length().to_string())
  buf.write_char('\n')
  buf.write_string("Duplicate Groups:   ")
  buf.write_string(dups.length().to_string())
  buf.write_char('\n')

  let months = @qif.summarize_by_month(doc)
  if months.length() > 0 {
    buf.write_string("\n=== Monthly Summary ===\n")
    for m in months {
      buf.write_string(m.year.to_string())
      buf.write_char('-')
      buf.write_string(pad2(m.month))
      buf.write_string("  count=")
      buf.write_string(m.count.to_string())
      buf.write_string("  income=")
      buf.write_string(m.income.format())
      buf.write_string("  expense=")
      buf.write_string(m.expense.format())
      buf.write_string("  net=")
      buf.write_string(m.net.format())
      buf.write_char('\n')
    }
  }

  let cats = @qif.summarize_by_category(doc)
  if cats.length() > 0 {
    buf.write_string("\n=== Category Summary ===\n")
    for c in cats {
      buf.write_string(c.category)
      buf.write_string("  count=")
      buf.write_string(c.count.to_string())
      buf.write_string("  income=")
      buf.write_string(c.income.format())
      buf.write_string("  expense=")
      buf.write_string(c.expense.format())
      buf.write_string("  net=")
      buf.write_string(c.net.format())
      buf.write_char('\n')
    }
  }

  let invs = @qif.summarize_investments(doc)
  if invs.length() > 0 {
    buf.write_string("\n=== Investment Summary ===\n")
    for inv in invs {
      buf.write_string(inv.security)
      buf.write_string("  buys=")
      buf.write_string(inv.buy_count.to_string())
      buf.write_string("  sells=")
      buf.write_string(inv.sell_count.to_string())
      buf.write_string("  divs=")
      buf.write_string(inv.dividend_count.to_string())
      buf.write_string("  commission=")
      buf.write_string(inv.total_commission.format())
      buf.write_string("  net_cashflow=")
      buf.write_string(inv.net_cashflow.format())
      buf.write_char('\n')
    }
  }
  buf.to_string()
}

///|
fn format_transfers_report(doc : @qif.QifDocument) -> String {
  let transfers = @qif.find_transfers(doc)
  let buf = StringBuilder()
  buf.write_string("=== Inter-Account Transfers (")
  buf.write_string(transfers.length().to_string())
  buf.write_string(") ===\n")
  for tx in transfers {
    let date_str = match tx.date {
      Some(d) => d.to_iso()
      None => "????-??-??"
    }
    let amt_str = match tx.amount {
      Some(m) => m.format()
      None => "0.00"
    }
    buf.write_string(date_str)
    buf.write_string("  ")
    if tx.account_name != "" {
      buf.write_string(tx.account_name)
      buf.write_string(" -> ")
    }
    buf.write_string(tx.category)
    buf.write_string("  ")
    buf.write_string(amt_str)
    if tx.payee != "" {
      buf.write_string("  (")
      buf.write_string(tx.payee)
      buf.write_char(')')
    }
    buf.write_char('\n')
  }
  buf.to_string()
}

///|
fn build_command() -> @argparse.Command {
  @argparse.Command::Command(
    "qif",
    about="QIF (Quicken Interchange Format) validator, analyzer, and converter",
    version="0.6.0",
    arg_required_else_help=true,
    flags=[
      @argparse.FlagArg::FlagArg(
        "check",
        short='c',
        about="Validate QIF input and exit with code 1 if errors are found",
      ),
      @argparse.FlagArg::FlagArg(
        "stats",
        short='s',
        about="Print document statistics, monthly summary, and category breakdown",
      ),
      @argparse.FlagArg::FlagArg(
        "dedup",
        short='d',
        about="Deduplicate transactions before analysis or export",
      ),
      @argparse.FlagArg::FlagArg(
        "sort",
        about="Sort transactions chronologically by date",
      ),
      @argparse.FlagArg::FlagArg(
        "transfers",
        about="Detect and list inter-account transfer transactions",
      ),
    ],
    options=[
      @argparse.OptionArg::OptionArg(
        "to",
        short='t',
        about="Output format: qif, json, csv, beancount, ledger",
        default_values=["qif"],
      ),
      @argparse.OptionArg::OptionArg(
        "output",
        short='o',
        about="Write output to file path (or '-' for stdout)",
        allow_hyphen_values=true,
      ),
    ],
    positionals=[
      @argparse.PositionArg::PositionArg(
        "input",
        about="Path to input .qif file (or '-' for stdin)",
        num_args=@argparse.ValueRange::single(),
        allow_hyphen_values=true,
      ),
    ],
  )
}

///|
async fn emit_output(text : String, output_path : String?) -> Unit {
  match output_path {
    Some(path) if path != "-" && path != "" =>
      @fs.write_text(path, text) catch {
        err => {
          write_stderr(
            "Error writing output file '" +
            path +
            "': " +
            err.to_string() +
            "\n",
          )
          @env.exit(1)
        }
      }
    _ => write_stdout(text)
  }
}

///|
async fn main {
  let cmd = build_command()
  let all_args = @env.args()
  let argv : Array[String] = []
  for i = 1; i < all_args.length(); i = i + 1 {
    argv.push(all_args[i])
  }
  let matches = match cmd.parse_outcome(argv=argv[:]) {
    @argparse.ParseOutcome::Help(msg) => {
      write_stdout(msg + "\n")
      return
    }
    @argparse.ParseOutcome::Version(msg) => {
      write_stdout(msg + "\n")
      return
    }
    @argparse.ParseOutcome::Failed(err) => {
      write_stderr("Error: " + err.to_string() + "\n")
      @env.exit(2)
    }
    @argparse.ParseOutcome::Parsed(m) => m
  }

  let input_path = match matches.values.get("input") {
    Some(vals) if vals.length() > 0 => vals[0]
    _ => {
      write_stderr("Error: missing input path\n")
      @env.exit(2)
    }
  }

  let raw_content = if input_path == "-" {
    let bytes = @stdio.stdin.read_all() catch {
      _ => {
        write_stderr("Error reading stdin\n")
        @env.exit(1)
      }
    }
    @utf8.decode_lossy(bytes[:])
  } else {
    @fs.read_text(input_path) catch {
      err => {
        write_stderr(
          "Error reading file '" + input_path + "': " + err.to_string() + "\n",
        )
        @env.exit(1)
      }
    }
  }

  let check_mode = matches.flags.get("check").unwrap_or(false)
  let stats_mode = matches.flags.get("stats").unwrap_or(false)
  let dedup_mode = matches.flags.get("dedup").unwrap_or(false)
  let sort_mode = matches.flags.get("sort").unwrap_or(false)
  let transfers_mode = matches.flags.get("transfers").unwrap_or(false)

  let format = match matches.values.get("to") {
    Some(vals) if vals.length() > 0 => vals[0].to_lower()
    _ => "qif"
  }
  let output_path = match matches.values.get("output") {
    Some(vals) if vals.length() > 0 => Some(vals[0])
    _ => None
  }

  let res = @qif.parse_and_validate(raw_content)
  let mut doc = res.document
  if dedup_mode {
    doc = @qif.deduplicate(doc)
  }
  if sort_mode {
    doc = {
      accounts: doc.accounts,
      categories: doc.categories,
      transactions: @qif.sort_by_date(doc.transactions),
    }
  }

  if check_mode {
    let mut err_count = 0
    let mut warn_count = 0
    for d in res.diagnostics {
      match d.severity {
        @qif.Severity::Error => err_count = err_count + 1
        @qif.Severity::Warning => warn_count = warn_count + 1
      }
    }
    if res.diagnostics.length() > 0 {
      write_stderr(format_diagnostics(res.diagnostics))
    }
    if err_count > 0 {
      write_stderr(
        "FAILED: " +
        err_count.to_string() +
        " error(s), " +
        warn_count.to_string() +
        " warning(s)\n",
      )
      @env.exit(1)
    }
    if !stats_mode && !transfers_mode {
      emit_output(
        "OK: " +
        doc.transactions.length().to_string() +
        " transaction(s), 0 errors, " +
        warn_count.to_string() +
        " warning(s)\n",
        output_path,
      )
      return
    }
  }

  if stats_mode || transfers_mode {
    let out = StringBuilder()
    if stats_mode {
      out.write_string(format_stats_report(doc, res.diagnostics))
    }
    if transfers_mode {
      if stats_mode {
        out.write_char('\n')
      }
      out.write_string(format_transfers_report(doc))
    }
    emit_output(out.to_string(), output_path)
    return
  }

  let converted = match format {
    "qif" => @qif.format_qif(doc)
    "json" => @qif.to_json(doc) + "\n"
    "csv" => @qif.to_csv(doc)
    "beancount" => @qif.to_beancount(doc)
    "ledger" => @qif.to_ledger(doc)
    _ => {
      write_stderr(
        "Error: unsupported output format '" +
        format +
        "'. Expected one of: qif, json, csv, beancount, ledger\n",
      )
      @env.exit(2)
    }
  }
  emit_output(converted, output_path)
}
