function _M0TP214layooo_2dlyers3qif5Money(param0) {
  this.cents = param0;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB21int64__to__string__js = (num, radix) => BigInt.asIntN(64, num).toString(radix);
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB3MapGsRP214layooo_2dlyers3qif8CatAccumE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGiRP214layooo_2dlyers3qif10MonthAccumE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsRP214layooo_2dlyers3qif8CatAccumE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP214layooo_2dlyers3qif14DuplicateGroupE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGiRP214layooo_2dlyers3qif10MonthAccumE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB12MutArrayViewGiE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0DTP214layooo_2dlyers3qif11SectionType4Bank() {}
_M0DTP214layooo_2dlyers3qif11SectionType4Bank.prototype.$tag = 0;
var _M0DTP214layooo_2dlyers3qif11SectionType4Bank__ = new _M0DTP214layooo_2dlyers3qif11SectionType4Bank();
function _M0DTP214layooo_2dlyers3qif11SectionType5CCard() {}
_M0DTP214layooo_2dlyers3qif11SectionType5CCard.prototype.$tag = 1;
var _M0DTP214layooo_2dlyers3qif11SectionType5CCard__ = new _M0DTP214layooo_2dlyers3qif11SectionType5CCard();
function _M0DTP214layooo_2dlyers3qif11SectionType4Cash() {}
_M0DTP214layooo_2dlyers3qif11SectionType4Cash.prototype.$tag = 2;
var _M0DTP214layooo_2dlyers3qif11SectionType4Cash__ = new _M0DTP214layooo_2dlyers3qif11SectionType4Cash();
function _M0DTP214layooo_2dlyers3qif11SectionType4OthA() {}
_M0DTP214layooo_2dlyers3qif11SectionType4OthA.prototype.$tag = 3;
var _M0DTP214layooo_2dlyers3qif11SectionType4OthA__ = new _M0DTP214layooo_2dlyers3qif11SectionType4OthA();
function _M0DTP214layooo_2dlyers3qif11SectionType4OthL() {}
_M0DTP214layooo_2dlyers3qif11SectionType4OthL.prototype.$tag = 4;
var _M0DTP214layooo_2dlyers3qif11SectionType4OthL__ = new _M0DTP214layooo_2dlyers3qif11SectionType4OthL();
function _M0DTP214layooo_2dlyers3qif11SectionType5Invst() {}
_M0DTP214layooo_2dlyers3qif11SectionType5Invst.prototype.$tag = 5;
var _M0DTP214layooo_2dlyers3qif11SectionType5Invst__ = new _M0DTP214layooo_2dlyers3qif11SectionType5Invst();
function _M0DTP214layooo_2dlyers3qif11SectionType3Cat() {}
_M0DTP214layooo_2dlyers3qif11SectionType3Cat.prototype.$tag = 6;
var _M0DTP214layooo_2dlyers3qif11SectionType3Cat__ = new _M0DTP214layooo_2dlyers3qif11SectionType3Cat();
function _M0DTP214layooo_2dlyers3qif11SectionType7Account() {}
_M0DTP214layooo_2dlyers3qif11SectionType7Account.prototype.$tag = 7;
var _M0DTP214layooo_2dlyers3qif11SectionType7Account__ = new _M0DTP214layooo_2dlyers3qif11SectionType7Account();
function _M0DTP214layooo_2dlyers3qif11SectionType7Unknown(param0) {
  this._0 = param0;
}
_M0DTP214layooo_2dlyers3qif11SectionType7Unknown.prototype.$tag = 8;
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP214layooo_2dlyers3qif11TransactionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP214layooo_2dlyers3qif11QifDocument(param0, param1, param2) {
  this.accounts = param0;
  this.categories = param1;
  this.transactions = param2;
}
function _M0TPB9ArrayViewGUiRP214layooo_2dlyers3qif10MonthAccumEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP214layooo_2dlyers3qif10MonthAccum(param0, param1, param2, param3, param4) {
  this.year = param0;
  this.month = param1;
  this.count = param2;
  this.income = param3;
  this.expense = param4;
}
function _M0TPB5ArrayGRP214layooo_2dlyers3qif14MonthlySummaryE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP214layooo_2dlyers3qif14MonthlySummary(param0, param1, param2, param3, param4, param5) {
  this.year = param0;
  this.month = param1;
  this.count = param2;
  this.income = param3;
  this.expense = param4;
  this.net = param5;
}
function _M0DTP214layooo_2dlyers3qif13ClearedStatus7Unclear() {}
_M0DTP214layooo_2dlyers3qif13ClearedStatus7Unclear.prototype.$tag = 0;
var _M0DTP214layooo_2dlyers3qif13ClearedStatus7Unclear__ = new _M0DTP214layooo_2dlyers3qif13ClearedStatus7Unclear();
function _M0DTP214layooo_2dlyers3qif13ClearedStatus7Cleared() {}
_M0DTP214layooo_2dlyers3qif13ClearedStatus7Cleared.prototype.$tag = 1;
var _M0DTP214layooo_2dlyers3qif13ClearedStatus7Cleared__ = new _M0DTP214layooo_2dlyers3qif13ClearedStatus7Cleared();
function _M0DTP214layooo_2dlyers3qif13ClearedStatus10Reconciled() {}
_M0DTP214layooo_2dlyers3qif13ClearedStatus10Reconciled.prototype.$tag = 2;
var _M0DTP214layooo_2dlyers3qif13ClearedStatus10Reconciled__ = new _M0DTP214layooo_2dlyers3qif13ClearedStatus10Reconciled();
function _M0DTP214layooo_2dlyers3qif13ClearedStatus7Unknown(param0) {
  this._0 = param0;
}
_M0DTP214layooo_2dlyers3qif13ClearedStatus7Unknown.prototype.$tag = 3;
function _M0TP214layooo_2dlyers3qif7QifDate(param0, param1, param2) {
  this.year = param0;
  this.month = param1;
  this.day = param2;
}
function _M0TP214layooo_2dlyers3qif10AccBuilder(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.name = param0;
  this.account_type = param1;
  this.description = param2;
  this.credit_limit = param3;
  this.statement_balance = param4;
  this.statement_date = param5;
  this.start_line = param6;
  this.has_fields = param7;
}
function _M0TP214layooo_2dlyers3qif10CatBuilder(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.name = param0;
  this.description = param1;
  this.tax_related = param2;
  this.is_income = param3;
  this.is_expense = param4;
  this.budget_amount = param5;
  this.tax_schedule = param6;
  this.start_line = param7;
  this.has_fields = param8;
}
function _M0TP214layooo_2dlyers3qif9SplitItem(param0, param1, param2, param3) {
  this.category = param0;
  this.memo = param1;
  this.amount = param2;
  this.line = param3;
}
function _M0TP214layooo_2dlyers3qif11Transaction(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
  this.section = param0;
  this.account_name = param1;
  this.date = param2;
  this.amount = param3;
  this.u_amount = param4;
  this.payee = param5;
  this.memo = param6;
  this.category = param7;
  this.number = param8;
  this.cleared = param9;
  this.address = param10;
  this.splits = param11;
  this.security = param12;
  this.action = param13;
  this.price = param14;
  this.quantity = param15;
  this.commission = param16;
  this.start_line = param17;
}
function _M0TP214layooo_2dlyers3qif9TxBuilder(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
  this.section = param0;
  this.account_name = param1;
  this.date = param2;
  this.amount = param3;
  this.u_amount = param4;
  this.payee = param5;
  this.memo = param6;
  this.category = param7;
  this.number = param8;
  this.cleared = param9;
  this.address = param10;
  this.splits = param11;
  this.cur_split_cat = param12;
  this.cur_split_memo = param13;
  this.cur_split_amt = param14;
  this.cur_split_line = param15;
  this.security = param16;
  this.action = param17;
  this.price = param18;
  this.quantity = param19;
  this.commission = param20;
  this.start_line = param21;
  this.has_fields = param22;
}
function _M0TPB5ArrayGRP214layooo_2dlyers3qif9SplitItemE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP214layooo_2dlyers3qif13AccountRecordE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP214layooo_2dlyers3qif14CategoryRecordE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP214layooo_2dlyers3qif10DiagnosticE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP214layooo_2dlyers3qif10Diagnostic(param0, param1, param2, param3) {
  this.severity = param0;
  this.code = param1;
  this.line = param2;
  this.message = param3;
}
function _M0TP214layooo_2dlyers3qif13AccountRecord(param0, param1, param2, param3, param4, param5, param6) {
  this.name = param0;
  this.account_type = param1;
  this.description = param2;
  this.credit_limit = param3;
  this.statement_balance = param4;
  this.statement_date = param5;
  this.start_line = param6;
}
function _M0TP214layooo_2dlyers3qif14CategoryRecord(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.name = param0;
  this.description = param1;
  this.tax_related = param2;
  this.is_income = param3;
  this.is_expense = param4;
  this.budget_amount = param5;
  this.tax_schedule = param6;
  this.start_line = param7;
}
function _M0TP214layooo_2dlyers3qif11ParseResult(param0, param1) {
  this.document = param0;
  this.diagnostics = param1;
}
function _M0TP214layooo_2dlyers3qif13DocumentStats(param0, param1, param2, param3, param4, param5, param6) {
  this.account_count = param0;
  this.category_count = param1;
  this.transaction_count = param2;
  this.split_transaction_count = param3;
  this.total_income = param4;
  this.total_expense = param5;
  this.net_total = param6;
}
function _M0TPB9ArrayViewGUsRP214layooo_2dlyers3qif14DuplicateGroupEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP214layooo_2dlyers3qif14DuplicateGroup(param0, param1, param2) {
  this.fingerprint = param0;
  this.indices = param1;
  this.lines = param2;
}
function _M0TPB5ArrayGRP214layooo_2dlyers3qif14DuplicateGroupE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP214layooo_2dlyers3qif8CatAccum(param0, param1, param2) {
  this.count = param0;
  this.income = param1;
  this.expense = param2;
}
function _M0TPB9ArrayViewGUsRP214layooo_2dlyers3qif8CatAccumEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP214layooo_2dlyers3qif15CategorySummaryE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP214layooo_2dlyers3qif15CategorySummary(param0, param1, param2, param3, param4) {
  this.category = param0;
  this.count = param1;
  this.income = param2;
  this.expense = param3;
  this.net = param4;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0MP214layooo_2dlyers3qif5Money4zeroN6recordS1288 = new _M0TP214layooo_2dlyers3qif5Money(0n);
var _M0MPC16string6String4trimN6recordS769 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0MPC16string10StringView4trimN6recordS747 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FP214layooo_2dlyers3qif22parse__section__headerN6recordS1676 = new _M0TPC16string10StringView("!", 0, 1);
var _M0FP214layooo_2dlyers3qif22parse__section__headerN6recordS1677 = new _M0TPC16string10StringView("type:", 0, 5);
var _M0FP214layooo_2dlyers3qif12parse__moneyN6recordS1648 = new _M0TPC16string10StringView("(", 0, 1);
var _M0FP214layooo_2dlyers3qif12parse__moneyN6recordS1649 = new _M0TPC16string10StringView(")", 0, 1);
var _M0MPC16string10StringView9trim__endN6recordS762 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FP214layooo_2dlyers3qif12split__linesN6recordS1688 = new _M0TPC16string10StringView("﻿", 0, 1);
var _M0FP214layooo_2dlyers3qif13parse_2einnerN6recordS1714 = new _M0TPC16string10StringView("!", 0, 1);
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP214layooo_2dlyers3qif32category__to__beancount__accountN6recordS1439 = new _M0TPC16string10StringView("[", 0, 1);
var _M0FP214layooo_2dlyers3qif32category__to__beancount__accountN6recordS1440 = new _M0TPC16string10StringView("]", 0, 1);
var _M0FP214layooo_2dlyers3qif15find__transfersN6recordS1918 = new _M0TPC16string10StringView("[", 0, 1);
var _M0FP214layooo_2dlyers3qif15find__transfersN6recordS1919 = new _M0TPC16string10StringView("]", 0, 1);
var _M0FP214layooo_2dlyers3qif15find__transfersN6recordS1920 = new _M0TPC16string10StringView("[", 0, 1);
var _M0FP214layooo_2dlyers3qif15find__transfersN6recordS1921 = new _M0TPC16string10StringView("]", 0, 1);
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP214layooo_2dlyers3qif9SplitItemEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP214layooo_2dlyers3qif13AccountRecordE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP214layooo_2dlyers3qif9SplitItemEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP214layooo_2dlyers3qif13AccountRecordE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP214layooo_2dlyers3qif13AccountRecordE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP214layooo_2dlyers3qif13AccountRecordE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP214layooo_2dlyers3qif13AccountRecordE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0IP016_24default__implPB2Eq10not__equalGRP214layooo_2dlyers3qif5MoneyE(x, y) {
  return !(BigInt.asUintN(64, x.cents) === BigInt.asUintN(64, y.cents));
}
function _M0IP016_24default__implPB2Eq10not__equalGRP214layooo_2dlyers3qif11SectionTypeE(x, y) {
  return !_M0IP214layooo_2dlyers3qif11SectionTypePB2Eq5equal(x, y);
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC15int645Int6418to__string_2einner(self, radix) {
  return _M0FPB21int64__to__string__js(self, radix);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0MPC16string6String8find__by(self, pred) {
  const _p = new _M0TPC16string10StringView(self, 0, self.length);
  const _p$2 = _p.str;
  const _p$3 = _p.start;
  const _p$4 = _p.end;
  let _tmp = _p$3;
  let _tmp$2 = 0;
  while (true) {
    const _p$5 = _tmp;
    const _p$6 = _tmp$2;
    if (_p$5 < _p$4) {
      let _p$7;
      let _p$8;
      _L: {
        const _p$9 = _p$2.charCodeAt(_p$5);
        if (_p$9 >= 55296 && _p$9 <= 56319 && (_p$5 + 1 | 0) < _p$4) {
          const _p$10 = _p$2.charCodeAt(_p$5 + 1 | 0);
          if (_p$10 >= 56320 && _p$10 <= 57343) {
            const _tmp$3 = _p$5 + 2 | 0;
            const _p$11 = (((Math.imul(_p$9 - 55296 | 0, 1024) | 0) + _p$10 | 0) - 56320 | 0) + 65536 | 0;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          } else {
            const _tmp$3 = _p$5 + 1 | 0;
            const _p$11 = _p$9;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          }
        } else {
          const _tmp$3 = _p$5 + 1 | 0;
          const _p$10 = _p$9;
          _p$7 = _tmp$3;
          _p$8 = _p$10;
          break _L;
        }
      }
      if (pred(_p$8)) {
        return _p$6;
      }
      _tmp = _p$7;
      const _p$9 = _p$8;
      _tmp$2 = _p$6 + (_p$9 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0MPC16string10StringView11has__suffix(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function _M0MPC16string6String11has__suffix(self, str) {
  return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRP214layooo_2dlyers3qif13AccountRecordE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRP214layooo_2dlyers3qif13AccountRecordE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP214layooo_2dlyers3qif13AccountRecordE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP214layooo_2dlyers3qif13AccountRecordE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP214layooo_2dlyers3qif13AccountRecordE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP214layooo_2dlyers3qif13AccountRecordE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP214layooo_2dlyers3qif13AccountRecordE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string10StringView4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView4trimN6recordS747;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView12trim_2einner(self, chars);
}
function _M0MPC16string10StringView17trim__end_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(self, chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const end = _M0FPB24string__trim__end__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, self.start, end);
  }
}
function _M0MPC16string10StringView9trim__end(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView9trim__endN6recordS762;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView17trim__end_2einner(self, chars);
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS769;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC14char4Char20is__ascii__uppercase(self) {
  return self >= 65 && self <= 90;
}
function _M0MPC16string10StringView9to__lower(self) {
  const _p = self.str;
  const _p$2 = self.start;
  const _p$3 = self.end;
  let _bind;
  let _tmp = _p$2;
  let _tmp$2 = 0;
  while (true) {
    const _p$4 = _tmp;
    const _p$5 = _tmp$2;
    if (_p$4 < _p$3) {
      let _p$6;
      let _p$7;
      _L: {
        const _p$8 = _p.charCodeAt(_p$4);
        if (_p$8 >= 55296 && _p$8 <= 56319 && (_p$4 + 1 | 0) < _p$3) {
          const _p$9 = _p.charCodeAt(_p$4 + 1 | 0);
          if (_p$9 >= 56320 && _p$9 <= 57343) {
            const _tmp$3 = _p$4 + 2 | 0;
            const _p$10 = (((Math.imul(_p$8 - 55296 | 0, 1024) | 0) + _p$9 | 0) - 56320 | 0) + 65536 | 0;
            _p$6 = _tmp$3;
            _p$7 = _p$10;
            break _L;
          } else {
            const _tmp$3 = _p$4 + 1 | 0;
            const _p$10 = _p$8;
            _p$6 = _tmp$3;
            _p$7 = _p$10;
            break _L;
          }
        } else {
          const _tmp$3 = _p$4 + 1 | 0;
          const _p$9 = _p$8;
          _p$6 = _tmp$3;
          _p$7 = _p$9;
          break _L;
        }
      }
      if (_M0MPC14char4Char20is__ascii__uppercase(_p$7)) {
        _bind = _p$5;
        break;
      }
      _tmp = _p$6;
      const _p$8 = _p$7;
      _tmp$2 = _p$5 + (_p$8 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      _bind = undefined;
      break;
    }
  }
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.end - self.start | 0);
    const head = _M0MPC16string10StringView12unsafe__view(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, head.end - head.start | 0);
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(self, _idx, self.end - self.start | 0);
    const _bind$3 = _bind$2.str;
    const _bind$4 = _bind$2.start;
    const _bind$5 = _bind$2.end;
    let _tmp$3 = _bind$4;
    while (true) {
      const _string_index = _tmp$3;
      if (_string_index < _bind$5) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$6 = _bind$3.charCodeAt(_string_index);
          if (_bind$6 >= 55296 && _bind$6 <= 56319 && (_string_index + 1 | 0) < _bind$5) {
            const _bind$7 = _bind$3.charCodeAt(_string_index + 1 | 0);
            if (_bind$7 >= 56320 && _bind$7 <= 57343) {
              const _tmp$4 = _string_index + 2 | 0;
              const _p$4 = (((Math.imul(_bind$6 - 55296 | 0, 1024) | 0) + _bind$7 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$4;
              _decoded_char = _p$4;
              break _L;
            } else {
              const _tmp$4 = _string_index + 1 | 0;
              const _p$4 = _bind$6;
              _decoded_next_string_index = _tmp$4;
              _decoded_char = _p$4;
              break _L;
            }
          } else {
            const _tmp$4 = _string_index + 1 | 0;
            const _p$4 = _bind$6;
            _decoded_next_string_index = _tmp$4;
            _decoded_char = _p$4;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp$3 = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    const _bind$6 = buf.val;
    return new _M0TPC16string10StringView(_bind$6, 0, _bind$6.length);
  }
}
function _M0MPC16string6String9to__lower(self) {
  const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__uppercase(c));
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
    const head = new _M0TPC16string10StringView(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, _idx);
    const _bind_end = self.length;
    let _tmp = _idx;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  }
}
function _M0MPC16string6String9to__array(self) {
  const chars = _M0MPC15array5Array13Array_2einnerGcE(self.length);
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = self.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(chars, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return chars;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsRP214layooo_2dlyers3qif8CatAccumE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRP214layooo_2dlyers3qif8CatAccumE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGiRP214layooo_2dlyers3qif10MonthAccumE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGiRP214layooo_2dlyers3qif10MonthAccumE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers3qif8CatAccumE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGiRP214layooo_2dlyers3qif10MonthAccumE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsRP214layooo_2dlyers3qif8CatAccumE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGiRP214layooo_2dlyers3qif10MonthAccumE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsRP214layooo_2dlyers3qif8CatAccumE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRP214layooo_2dlyers3qif8CatAccumE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRP214layooo_2dlyers3qif8CatAccumE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGiRP214layooo_2dlyers3qif10MonthAccumE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGiRP214layooo_2dlyers3qif10MonthAccumE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGiRP214layooo_2dlyers3qif10MonthAccumE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRP214layooo_2dlyers3qif8CatAccumE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers3qif8CatAccumE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRP214layooo_2dlyers3qif8CatAccumE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers3qif8CatAccumE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGiRP214layooo_2dlyers3qif10MonthAccumE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGiRP214layooo_2dlyers3qif10MonthAccumE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGiRP214layooo_2dlyers3qif10MonthAccumE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGiRP214layooo_2dlyers3qif10MonthAccumE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsRP214layooo_2dlyers3qif8CatAccumE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRP214layooo_2dlyers3qif8CatAccumE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGiRP214layooo_2dlyers3qif10MonthAccumE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGiRP214layooo_2dlyers3qif10MonthAccumE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP214layooo_2dlyers3qif8CatAccumE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRP214layooo_2dlyers3qif8CatAccumE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP214layooo_2dlyers3qif8CatAccumE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers3qif8CatAccumE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRP214layooo_2dlyers3qif8CatAccumE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRP214layooo_2dlyers3qif8CatAccumE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP214layooo_2dlyers3qif8CatAccumE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers3qif8CatAccumE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP214layooo_2dlyers3qif14DuplicateGroupE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRP214layooo_2dlyers3qif8CatAccumE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP214layooo_2dlyers3qif14DuplicateGroupE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers3qif8CatAccumE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRP214layooo_2dlyers3qif8CatAccumE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRP214layooo_2dlyers3qif8CatAccumE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP214layooo_2dlyers3qif14DuplicateGroupE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers3qif8CatAccumE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGiRP214layooo_2dlyers3qif10MonthAccumE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGiRP214layooo_2dlyers3qif10MonthAccumE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGiRP214layooo_2dlyers3qif10MonthAccumE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGiRP214layooo_2dlyers3qif10MonthAccumE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGiRP214layooo_2dlyers3qif10MonthAccumE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGiRP214layooo_2dlyers3qif10MonthAccumE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGiRP214layooo_2dlyers3qif10MonthAccumE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGiRP214layooo_2dlyers3qif10MonthAccumE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsRP214layooo_2dlyers3qif8CatAccumE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP214layooo_2dlyers3qif8CatAccumE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP214layooo_2dlyers3qif14DuplicateGroupE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP214layooo_2dlyers3qif14DuplicateGroupE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsbE(self, key, value) {
  _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGiRP214layooo_2dlyers3qif10MonthAccumE(self, key, value) {
  _M0MPB3Map15set__with__hashGiRP214layooo_2dlyers3qif10MonthAccumE(self, key, value, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsRP214layooo_2dlyers3qif8CatAccumE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRP214layooo_2dlyers3qif8CatAccumE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP214layooo_2dlyers3qif8CatAccumE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP214layooo_2dlyers3qif14DuplicateGroupE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRP214layooo_2dlyers3qif8CatAccumE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP214layooo_2dlyers3qif14DuplicateGroupE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGiRP214layooo_2dlyers3qif10MonthAccumE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGiRP214layooo_2dlyers3qif10MonthAccumE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGiRP214layooo_2dlyers3qif10MonthAccumE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsRP214layooo_2dlyers3qif8CatAccumE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP214layooo_2dlyers3qif14DuplicateGroupE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsbE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return -1;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return -1;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGiRP214layooo_2dlyers3qif10MonthAccumE(self, key) {
  const hash = _M0IPC13int3IntPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cu = self.charCodeAt(_);
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      acc = _M0FPB13consume4__acc(acc, cu);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0IPC13int3IntPB4Hash4hash(self) {
  const acc = (((_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0) >>> 0) + (4 >>> 0) | 0;
  return _M0FPB13finalize__acc(_M0FPB13consume4__acc(acc, self));
}
function _M0MPC15array12MutArrayView4swapGiE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGiE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGiE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGiE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB19fixed__bubble__sortGiE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && arr.buf[arr.start + (j - 1 | 0) | 0] > arr.buf[arr.start + j | 0]) {
          _M0MPC15array12MutArrayView4swapGiE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__choose__pivotN7sort__2S1198GiE(arr, swaps, a, b) {
  if (arr.buf[arr.start + a | 0] > arr.buf[arr.start + b | 0]) {
    _M0MPC15array12MutArrayView4swapGiE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB20fixed__choose__pivotN7sort__3S1199GiE(arr, swaps, a, b, c) {
  _M0FPB20fixed__choose__pivotN7sort__2S1198GiE(arr, swaps, a, b);
  _M0FPB20fixed__choose__pivotN7sort__2S1198GiE(arr, swaps, b, c);
  _M0FPB20fixed__choose__pivotN7sort__2S1198GiE(arr, swaps, a, b);
}
function _M0FPB20fixed__choose__pivotGiE(arr) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    if (len > 50) {
      _M0FPB20fixed__choose__pivotN7sort__3S1199GiE(arr, swaps, a - 1 | 0, a, a + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S1199GiE(arr, swaps, b - 1 | 0, b, b + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S1199GiE(arr, swaps, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB20fixed__choose__pivotN7sort__3S1199GiE(arr, swaps, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGiE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB17fixed__sift__downGiE(arr, index) {
  const len = arr.end - arr.start | 0;
  const half = len / 2 | 0;
  let _tmp = index;
  while (true) {
    const index$2 = _tmp;
    if (index$2 < half) {
      const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
      const right = left + 1 | 0;
      const child = right < len && arr.buf[arr.start + left | 0] < arr.buf[arr.start + right | 0] ? right : left;
      if (arr.buf[arr.start + index$2 | 0] >= arr.buf[arr.start + child | 0]) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGiE(arr, index$2, child);
      _tmp = child;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__heap__sortGiE(arr) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB17fixed__sift__downGiE(arr, i);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGiE(arr, 0, i);
      _M0FPB17fixed__sift__downGiE(_M0MPC15array12MutArrayView5sliceGiE(arr, 0, i), 0);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB16fixed__partitionGiE(arr, pivot_index) {
  _M0MPC15array12MutArrayView4swapGiE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (arr.buf[arr.start + j | 0] < pivot) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGiE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGiE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB24fixed__try__bubble__sortGiE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && arr.buf[arr.start + (j - 1 | 0) | 0] > arr.buf[arr.start + j | 0]) {
          _M0MPC15array12MutArrayView4swapGiE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB18fixed__quick__sortGiE(arr, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB19fixed__bubble__sortGiE(arr$2);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB17fixed__heap__sortGiE(arr$2);
      return undefined;
    }
    const _bind = _M0FPB20fixed__choose__pivotGiE(arr$2);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB24fixed__try__bubble__sortGiE(arr$2)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB16fixed__partitionGiE(arr$2, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$2 = _Some;
      if (_p$2 === arr$2.buf[arr$2.start + _pivot | 0]) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && _p$2 === arr$2.buf[arr$2.start + i$2 | 0]) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGiE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGiE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGiE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB18fixed__quick__sortGiE(left, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB18fixed__quick__sortGiE(right, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView4sortGiE(self) {
  _M0FPB18fixed__quick__sortGiE(self, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array4sortGiE(self) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView4sortGiE(new _M0TPB12MutArrayViewGiE(self.buf, 0, _bind));
}
function _M0IP214layooo_2dlyers3qif11SectionTypePB2Eq5equal(_x_479, _x_480) {
  switch (_x_479.$tag) {
    case 0: {
      if (_x_480.$tag === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_480.$tag === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_480.$tag === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_480.$tag === 3) {
        return true;
      } else {
        return false;
      }
    }
    case 4: {
      if (_x_480.$tag === 4) {
        return true;
      } else {
        return false;
      }
    }
    case 5: {
      if (_x_480.$tag === 5) {
        return true;
      } else {
        return false;
      }
    }
    case 6: {
      if (_x_480.$tag === 6) {
        return true;
      } else {
        return false;
      }
    }
    case 7: {
      if (_x_480.$tag === 7) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      const _Unknown = _x_479;
      const _$42$x0_481 = _Unknown._0;
      if (_x_480.$tag === 8) {
        const _Unknown$2 = _x_480;
        const _$42$y0_482 = _Unknown$2._0;
        return _$42$x0_481 === _$42$y0_482;
      } else {
        return false;
      }
    }
  }
}
function _M0MP214layooo_2dlyers3qif5Money11from__cents(cents) {
  return new _M0TP214layooo_2dlyers3qif5Money(cents);
}
function _M0MP214layooo_2dlyers3qif5Money3add(self, other) {
  return new _M0TP214layooo_2dlyers3qif5Money(BigInt.asUintN(64, self.cents + other.cents));
}
function _M0MP214layooo_2dlyers3qif5Money3neg(self) {
  return new _M0TP214layooo_2dlyers3qif5Money(BigInt.asUintN(64, -self.cents));
}
function _M0MP214layooo_2dlyers3qif5Money6format(self) {
  const neg = BigInt.asIntN(64, self.cents) < BigInt.asIntN(64, 0n);
  const abs_cents = neg ? BigInt.asUintN(64, -self.cents) : self.cents;
  if (100n === 0n) {
    $panic();
  }
  const major = BigInt.asUintN(64, BigInt.asIntN(64, abs_cents) / BigInt.asIntN(64, 100n));
  if (100n === 0n) {
    $panic();
  }
  const minor = BigInt.asUintN(64, BigInt.asIntN(64, abs_cents) % BigInt.asIntN(64, 100n));
  const minor_str = BigInt.asIntN(64, minor) < BigInt.asIntN(64, 10n) ? `0${_M0MPC15int645Int6418to__string_2einner(minor, 10)}` : _M0MPC15int645Int6418to__string_2einner(minor, 10);
  const prefix = neg ? "-" : "";
  return `${prefix}${_M0MPC15int645Int6418to__string_2einner(major, 10)}.${minor_str}`;
}
function _M0FP214layooo_2dlyers3qif14is__leap__year(year) {
  return (year % 4 | 0) === 0 && (year % 100 | 0) !== 0 || (year % 400 | 0) === 0;
}
function _M0FP214layooo_2dlyers3qif15days__in__month(year, month) {
  switch (month) {
    case 1: {
      return 31;
    }
    case 3: {
      return 31;
    }
    case 5: {
      return 31;
    }
    case 7: {
      return 31;
    }
    case 8: {
      return 31;
    }
    case 10: {
      return 31;
    }
    case 12: {
      return 31;
    }
    case 4: {
      return 30;
    }
    case 6: {
      return 30;
    }
    case 9: {
      return 30;
    }
    case 11: {
      return 30;
    }
    case 2: {
      return _M0FP214layooo_2dlyers3qif14is__leap__year(year) ? 29 : 28;
    }
    default: {
      return 0;
    }
  }
}
function _M0MP214layooo_2dlyers3qif7QifDate9is__valid(self) {
  if (self.year < 1900 || self.year > 2199) {
    return false;
  }
  const max_day = _M0FP214layooo_2dlyers3qif15days__in__month(self.year, self.month);
  return max_day > 0 && (self.day >= 1 && self.day <= max_day);
}
function _M0FP214layooo_2dlyers3qif4pad2(n) {
  return n < 10 ? `0${_M0MPC13int3Int18to__string_2einner(n, 10)}` : _M0MPC13int3Int18to__string_2einner(n, 10);
}
function _M0FP214layooo_2dlyers3qif4pad4(n) {
  return n < 10 ? `000${_M0MPC13int3Int18to__string_2einner(n, 10)}` : n < 100 ? `00${_M0MPC13int3Int18to__string_2einner(n, 10)}` : n < 1000 ? `0${_M0MPC13int3Int18to__string_2einner(n, 10)}` : _M0MPC13int3Int18to__string_2einner(n, 10);
}
function _M0MP214layooo_2dlyers3qif7QifDate7to__iso(self) {
  return `${_M0FP214layooo_2dlyers3qif4pad4(self.year)}-${_M0FP214layooo_2dlyers3qif4pad2(self.month)}-${_M0FP214layooo_2dlyers3qif4pad2(self.day)}`;
}
function _M0MP214layooo_2dlyers3qif7QifDate7to__qif(self) {
  return `${_M0FP214layooo_2dlyers3qif4pad2(self.month)}/${_M0FP214layooo_2dlyers3qif4pad2(self.day)}/${_M0FP214layooo_2dlyers3qif4pad4(self.year)}`;
}
function _M0MP214layooo_2dlyers3qif11SectionType10to__header(self) {
  switch (self.$tag) {
    case 0: {
      return "!Type:Bank";
    }
    case 1: {
      return "!Type:CCard";
    }
    case 2: {
      return "!Type:Cash";
    }
    case 3: {
      return "!Type:Oth A";
    }
    case 4: {
      return "!Type:Oth L";
    }
    case 5: {
      return "!Type:Invst";
    }
    case 6: {
      return "!Type:Cat";
    }
    case 7: {
      return "!Account";
    }
    default: {
      const _Unknown = self;
      const _s = _Unknown._0;
      return `!Type:${_s}`;
    }
  }
}
function _M0MP214layooo_2dlyers3qif13ClearedStatus13to__qif__code(self) {
  switch (self.$tag) {
    case 0: {
      return "";
    }
    case 1: {
      return "c";
    }
    case 2: {
      return "R";
    }
    default: {
      const _Unknown = self;
      return _Unknown._0;
    }
  }
}
function _M0FP214layooo_2dlyers3qif11format__qif(doc) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  if (doc.categories.len > 0) {
    const _p = "!Type:Cat\n";
    out.val = `${out.val}${_p}`;
    const _bind = doc.categories;
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const cat = _bind$3[_];
        if (cat.name.length > 0) {
          const _p$2 = `N${cat.name}\n`;
          out.val = `${out.val}${_p$2}`;
        }
        if (cat.description.length > 0) {
          const _p$2 = `D${cat.description}\n`;
          out.val = `${out.val}${_p$2}`;
        }
        if (cat.tax_related) {
          const _p$2 = "T\n";
          out.val = `${out.val}${_p$2}`;
        }
        if (cat.is_income) {
          const _p$2 = "I\n";
          out.val = `${out.val}${_p$2}`;
        }
        if (cat.is_expense) {
          const _p$2 = "E\n";
          out.val = `${out.val}${_p$2}`;
        }
        const _bind$4 = cat.budget_amount;
        if (_bind$4 === undefined) {
        } else {
          const _Some = _bind$4;
          const _m = _Some;
          const _p$2 = `B${_M0MP214layooo_2dlyers3qif5Money6format(_m)}\n`;
          out.val = `${out.val}${_p$2}`;
        }
        if (cat.tax_schedule.length > 0) {
          const _p$2 = `R${cat.tax_schedule}\n`;
          out.val = `${out.val}${_p$2}`;
        }
        const _p$2 = "^\n";
        out.val = `${out.val}${_p$2}`;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (doc.accounts.len > 0) {
    const _p = "!Account\n";
    out.val = `${out.val}${_p}`;
    const _bind = doc.accounts;
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const acc = _bind$3[_];
        if (acc.name.length > 0) {
          const _p$2 = `N${acc.name}\n`;
          out.val = `${out.val}${_p$2}`;
        }
        if (acc.account_type.length > 0) {
          const _p$2 = `T${acc.account_type}\n`;
          out.val = `${out.val}${_p$2}`;
        }
        if (acc.description.length > 0) {
          const _p$2 = `D${acc.description}\n`;
          out.val = `${out.val}${_p$2}`;
        }
        const _bind$4 = acc.credit_limit;
        if (_bind$4 === undefined) {
        } else {
          const _Some = _bind$4;
          const _m = _Some;
          const _p$2 = `L${_M0MP214layooo_2dlyers3qif5Money6format(_m)}\n`;
          out.val = `${out.val}${_p$2}`;
        }
        const _bind$5 = acc.statement_balance;
        if (_bind$5 === undefined) {
        } else {
          const _Some = _bind$5;
          const _m = _Some;
          const _p$2 = `$${_M0MP214layooo_2dlyers3qif5Money6format(_m)}\n`;
          out.val = `${out.val}${_p$2}`;
        }
        const _bind$6 = acc.statement_date;
        if (_bind$6 === undefined) {
        } else {
          const _Some = _bind$6;
          const _d = _Some;
          const _p$2 = `/${_M0MP214layooo_2dlyers3qif7QifDate7to__qif(_d)}\n`;
          out.val = `${out.val}${_p$2}`;
        }
        const _p$2 = "^\n";
        out.val = `${out.val}${_p$2}`;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  let active_section = undefined;
  const _bind = doc.transactions;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const tx = _bind$3[_];
      const _bind$4 = active_section;
      let need_header;
      if (_bind$4 === undefined) {
        need_header = true;
      } else {
        const _Some = _bind$4;
        const _prev = _Some;
        need_header = _M0IP016_24default__implPB2Eq10not__equalGRP214layooo_2dlyers3qif11SectionTypeE(_prev, tx.section);
      }
      if (need_header) {
        const _p = `${_M0MP214layooo_2dlyers3qif11SectionType10to__header(tx.section)}\n`;
        out.val = `${out.val}${_p}`;
        active_section = tx.section;
      }
      const _bind$5 = tx.date;
      if (_bind$5 === undefined) {
      } else {
        const _Some = _bind$5;
        const _d = _Some;
        const _p = `D${_M0MP214layooo_2dlyers3qif7QifDate7to__qif(_d)}\n`;
        out.val = `${out.val}${_p}`;
      }
      const _bind$6 = tx.amount;
      if (_bind$6 === undefined) {
      } else {
        const _Some = _bind$6;
        const _m = _Some;
        const _p = `T${_M0MP214layooo_2dlyers3qif5Money6format(_m)}\n`;
        out.val = `${out.val}${_p}`;
      }
      const _bind$7 = tx.u_amount;
      if (_bind$7 === undefined) {
      } else {
        const _Some = _bind$7;
        const _u = _Some;
        const _bind$8 = tx.amount;
        if (_bind$8 === undefined) {
          const _p = `U${_M0MP214layooo_2dlyers3qif5Money6format(_u)}\n`;
          out.val = `${out.val}${_p}`;
        } else {
          const _Some$2 = _bind$8;
          const _t = _Some$2;
          if (_M0IP016_24default__implPB2Eq10not__equalGRP214layooo_2dlyers3qif5MoneyE(_u, _t)) {
            const _p = `U${_M0MP214layooo_2dlyers3qif5Money6format(_u)}\n`;
            out.val = `${out.val}${_p}`;
          }
        }
      }
      const cleared_code = _M0MP214layooo_2dlyers3qif13ClearedStatus13to__qif__code(tx.cleared);
      if (cleared_code.length > 0) {
        const _p = `C${cleared_code}\n`;
        out.val = `${out.val}${_p}`;
      }
      if (_M0IP214layooo_2dlyers3qif11SectionTypePB2Eq5equal(tx.section, _M0DTP214layooo_2dlyers3qif11SectionType5Invst__)) {
        if (tx.action.length > 0) {
          const _p = `N${tx.action}\n`;
          out.val = `${out.val}${_p}`;
        }
        if (tx.security.length > 0) {
          const _p = `Y${tx.security}\n`;
          out.val = `${out.val}${_p}`;
        }
        const _bind$8 = tx.price;
        if (_bind$8 === undefined) {
        } else {
          const _Some = _bind$8;
          const _p = _Some;
          const _p$2 = `I${_M0MP214layooo_2dlyers3qif5Money6format(_p)}\n`;
          out.val = `${out.val}${_p$2}`;
        }
        if (tx.quantity.length > 0) {
          const _p = `Q${tx.quantity}\n`;
          out.val = `${out.val}${_p}`;
        }
        const _bind$9 = tx.commission;
        if (_bind$9 === undefined) {
        } else {
          const _Some = _bind$9;
          const _c = _Some;
          const _p = `O${_M0MP214layooo_2dlyers3qif5Money6format(_c)}\n`;
          out.val = `${out.val}${_p}`;
        }
      } else {
        if (tx.number.length > 0) {
          const _p = `N${tx.number}\n`;
          out.val = `${out.val}${_p}`;
        }
      }
      if (tx.payee.length > 0) {
        const _p = `P${tx.payee}\n`;
        out.val = `${out.val}${_p}`;
      }
      if (tx.memo.length > 0) {
        const _p = `M${tx.memo}\n`;
        out.val = `${out.val}${_p}`;
      }
      const _bind$8 = tx.address;
      const _bind$9 = _bind$8.len;
      const _bind$10 = _bind$8.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$9) {
          const addr = _bind$10[_$2];
          const _p = `A${addr}\n`;
          out.val = `${out.val}${_p}`;
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (tx.category.length > 0) {
        const _p = `L${tx.category}\n`;
        out.val = `${out.val}${_p}`;
      }
      const _bind$11 = tx.splits;
      const _bind$12 = _bind$11.len;
      const _bind$13 = _bind$11.buf;
      let _tmp$3 = 0;
      while (true) {
        const _$2 = _tmp$3;
        if (_$2 < _bind$12) {
          const sp = _bind$13[_$2];
          const _p = `S${sp.category}\n`;
          out.val = `${out.val}${_p}`;
          if (sp.memo.length > 0) {
            const _p$2 = `E${sp.memo}\n`;
            out.val = `${out.val}${_p$2}`;
          }
          const _bind$14 = sp.amount;
          if (_bind$14 === undefined) {
          } else {
            const _Some = _bind$14;
            const _m = _Some;
            const _p$2 = `$${_M0MP214layooo_2dlyers3qif5Money6format(_m)}\n`;
            out.val = `${out.val}${_p$2}`;
          }
          _tmp$3 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p = "^\n";
      out.val = `${out.val}${_p}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP214layooo_2dlyers3qif11csv__escape(field) {
  let needs_quote = false;
  const _bind = field.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = field.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = field.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 44 || (_decoded_char === 34 || (_decoded_char === 10 || _decoded_char === 13))) {
        needs_quote = true;
        break;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  if (!needs_quote) {
    return field;
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  const _bind$2 = field.length;
  let _tmp$2 = 0;
  while (true) {
    const _string_index = _tmp$2;
    if (_string_index < _bind$2) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$3 = field.charCodeAt(_string_index);
        if (_bind$3 >= 55296 && _bind$3 <= 56319 && (_string_index + 1 | 0) < _bind$2) {
          const _bind$4 = field.charCodeAt(_string_index + 1 | 0);
          if (_bind$4 >= 56320 && _bind$4 <= 57343) {
            const _tmp$3 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$3 - 55296 | 0, 1024) | 0) + _bind$4 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$3;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$3 = _string_index + 1 | 0;
            const _p = _bind$3;
            _decoded_next_string_index = _tmp$3;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$3 = _string_index + 1 | 0;
          const _p = _bind$3;
          _decoded_next_string_index = _tmp$3;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 34) {
        const _p = "\"\"";
        buf.val = `${buf.val}${_p}`;
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      _tmp$2 = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  return buf.val;
}
function _M0FP214layooo_2dlyers3qif7to__csv(doc) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "section,account,date,amount,payee,category,memo,number,cleared,splits\n";
  out.val = `${out.val}${_p}`;
  const _bind = doc.transactions;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const tx = _bind$3[_];
      const _bind$4 = tx.date;
      let date_s;
      if (_bind$4 === undefined) {
        date_s = "";
      } else {
        const _Some = _bind$4;
        const _d = _Some;
        date_s = _M0MP214layooo_2dlyers3qif7QifDate7to__iso(_d);
      }
      const _bind$5 = tx.amount;
      let amt_s;
      if (_bind$5 === undefined) {
        amt_s = "";
      } else {
        const _Some = _bind$5;
        const _m = _Some;
        amt_s = _M0MP214layooo_2dlyers3qif5Money6format(_m);
      }
      let row_buf = [_M0MP214layooo_2dlyers3qif11SectionType10to__header(tx.section), tx.account_name, date_s, amt_s, tx.payee, tx.category, tx.memo, tx.number, _M0MP214layooo_2dlyers3qif13ClearedStatus13to__qif__code(tx.cleared), _M0MPC13int3Int18to__string_2einner(tx.splits.len, 10)];
      let row_len = 10;
      const _bind$6 = row_len;
      const _bind$7 = row_buf;
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < _bind$6) {
          const cell = _bind$7[i];
          if (i > 0) {
            _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
          }
          const _p$2 = _M0FP214layooo_2dlyers3qif11csv__escape(cell);
          out.val = `${out.val}${_p$2}`;
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(out, 10);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP214layooo_2dlyers3qif28sanitize__beancount__segment(raw) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let first = true;
  const _bind = raw.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = raw.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = raw.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const ok = _decoded_char >= 65 && _decoded_char <= 90 || (_decoded_char >= 97 && _decoded_char <= 122 || (_decoded_char >= 48 && _decoded_char <= 57 || _decoded_char === 45));
      if (ok) {
        if (first && (_decoded_char >= 97 && _decoded_char <= 122)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char - 32 | 0);
        } else {
          if (first && (_decoded_char >= 48 && _decoded_char <= 57)) {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 88);
            _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
          } else {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
          }
        }
        first = false;
      } else {
        if (_decoded_char === 32 || (_decoded_char === 95 || _decoded_char === 47)) {
          if (!first) {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 45);
          }
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  const res = buf.val;
  return res.length === 0 ? "Uncategorized" : res;
}
function _M0FP214layooo_2dlyers3qif32category__to__beancount__account(cat, is_income) {
  const trimmed = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(cat, undefined));
  if (trimmed.length === 0) {
    return is_income ? "Income:Uncategorized" : "Expenses:Uncategorized";
  }
  if (_M0MPC16string6String11has__prefix(trimmed, _M0FP214layooo_2dlyers3qif32category__to__beancount__accountN6recordS1439) && (_M0MPC16string6String11has__suffix(trimmed, _M0FP214layooo_2dlyers3qif32category__to__beancount__accountN6recordS1440) && trimmed.length >= 3)) {
    const _bind = trimmed.length - 1 | 0;
    const _bind$2 = trimmed.length;
    const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(trimmed, 0, _bind$2, 1);
    const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(trimmed, 0, _bind$3, _bind$2, _bind);
    const inner = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(trimmed, _bind$3, _bind$4));
    return `Assets:${_M0FP214layooo_2dlyers3qif28sanitize__beancount__segment(inner)}`;
  }
  const root = is_income ? "Income" : "Expenses";
  const parts = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = trimmed.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = trimmed.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = trimmed.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 58) {
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(parts, _M0FP214layooo_2dlyers3qif28sanitize__beancount__segment(buf.val));
        buf.val = "";
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(parts, _M0FP214layooo_2dlyers3qif28sanitize__beancount__segment(buf.val));
  const joined = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  joined.val = `${joined.val}${root}`;
  const _bind$2 = parts.len;
  const _bind$3 = parts.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$2) {
      const seg = _bind$3[_];
      _M0IPB13StringBuilderPB6Logger11write__char(joined, 58);
      joined.val = `${joined.val}${seg}`;
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return joined.val;
}
function _M0FP214layooo_2dlyers3qif22escape__beancount__str(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 34) {
        const _p = "\\\"";
        buf.val = `${buf.val}${_p}`;
      } else {
        if (_decoded_char === 92) {
          const _p = "\\\\";
          buf.val = `${buf.val}${_p}`;
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP214layooo_2dlyers3qif21to__beancount_2einner(doc, default_account, currency) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = doc.transactions;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const tx = _bind$3[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 10);
      }
      const _bind$4 = tx.date;
      let date_s;
      if (_bind$4 === undefined) {
        date_s = "1970-01-01";
      } else {
        const _Some = _bind$4;
        const _d = _Some;
        date_s = _M0MP214layooo_2dlyers3qif7QifDate7to__iso(_d);
      }
      const _bind$5 = tx.cleared;
      let flag;
      switch (_bind$5.$tag) {
        case 1: {
          flag = "*";
          break;
        }
        case 2: {
          flag = "*";
          break;
        }
        default: {
          flag = "!";
        }
      }
      const payee = _M0FP214layooo_2dlyers3qif22escape__beancount__str(tx.payee);
      const memo = _M0FP214layooo_2dlyers3qif22escape__beancount__str(tx.memo);
      const _p = `${date_s} ${flag} \"${payee}\" \"${memo}\"\n`;
      out.val = `${out.val}${_p}`;
      const main_acc = tx.account_name.length > 0 ? `Assets:${_M0FP214layooo_2dlyers3qif28sanitize__beancount__segment(tx.account_name)}` : default_account;
      const _bind$6 = tx.amount;
      let amt;
      if (_bind$6 === undefined) {
        amt = _M0MP214layooo_2dlyers3qif5Money4zeroN6recordS1288;
      } else {
        const _Some = _bind$6;
        amt = _Some;
      }
      const _p$2 = `  ${main_acc}  ${_M0MP214layooo_2dlyers3qif5Money6format(amt)} ${currency}\n`;
      out.val = `${out.val}${_p$2}`;
      if (tx.splits.len > 0) {
        const _bind$7 = tx.splits;
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$8) {
            const sp = _bind$9[_];
            const _bind$10 = sp.amount;
            let sp_amt;
            if (_bind$10 === undefined) {
              sp_amt = _M0MP214layooo_2dlyers3qif5Money4zeroN6recordS1288;
            } else {
              const _Some = _bind$10;
              sp_amt = _Some;
            }
            const offset = _M0MP214layooo_2dlyers3qif5Money3neg(sp_amt);
            const acc = _M0FP214layooo_2dlyers3qif32category__to__beancount__account(sp.category, BigInt.asIntN(64, sp_amt.cents) > BigInt.asIntN(64, 0n));
            const _p$3 = `  ${acc}  ${_M0MP214layooo_2dlyers3qif5Money6format(offset)} ${currency}\n`;
            out.val = `${out.val}${_p$3}`;
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        const offset = _M0MP214layooo_2dlyers3qif5Money3neg(amt);
        const acc = _M0FP214layooo_2dlyers3qif32category__to__beancount__account(tx.category, BigInt.asIntN(64, amt.cents) > BigInt.asIntN(64, 0n));
        const _p$3 = `  ${acc}  ${_M0MP214layooo_2dlyers3qif5Money6format(offset)} ${currency}\n`;
        out.val = `${out.val}${_p$3}`;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP214layooo_2dlyers3qif15normalize__text(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let last_space = true;
  const _bind = _M0MPC16string10StringView9to__lower(_M0MPC16string6String4trim(s, undefined));
  const _bind$2 = _bind.str;
  const _bind$3 = _bind.start;
  const _bind$4 = _bind.end;
  let _tmp = _bind$3;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$4) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$5 = _bind$2.charCodeAt(_string_index);
        if (_bind$5 >= 55296 && _bind$5 <= 56319 && (_string_index + 1 | 0) < _bind$4) {
          const _bind$6 = _bind$2.charCodeAt(_string_index + 1 | 0);
          if (_bind$6 >= 56320 && _bind$6 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$5 - 55296 | 0, 1024) | 0) + _bind$6 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$5;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$5;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 32 || _decoded_char === 9) {
        if (!last_space) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
          last_space = true;
        }
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        last_space = false;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP214layooo_2dlyers3qif24transaction__fingerprint(tx) {
  const _bind = tx.date;
  let date_s;
  if (_bind === undefined) {
    date_s = "NO_DATE";
  } else {
    const _Some = _bind;
    const _d = _Some;
    date_s = _M0MP214layooo_2dlyers3qif7QifDate7to__iso(_d);
  }
  const _bind$2 = tx.amount;
  let amt_s;
  if (_bind$2 === undefined) {
    amt_s = "NO_AMT";
  } else {
    const _Some = _bind$2;
    const _m = _Some;
    amt_s = _M0MPC15int645Int6418to__string_2einner(_m.cents, 10);
  }
  return `${_M0MP214layooo_2dlyers3qif11SectionType10to__header(tx.section)}|${_M0FP214layooo_2dlyers3qif15normalize__text(tx.account_name)}|${date_s}|${amt_s}|${_M0FP214layooo_2dlyers3qif15normalize__text(tx.payee)}|${_M0FP214layooo_2dlyers3qif15normalize__text(tx.number)}`;
}
function _M0FP214layooo_2dlyers3qif11deduplicate(doc) {
  const _bind = [];
  const seen = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
  const unique_txs = new _M0TPB5ArrayGRP214layooo_2dlyers3qif11TransactionE([], 0);
  const _bind$2 = doc.transactions;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const tx = _bind$4[_];
      const fp = _M0FP214layooo_2dlyers3qif24transaction__fingerprint(tx);
      const _bind$5 = _M0MPB3Map3getGsbE(seen, fp);
      if (_bind$5 === -1) {
        _M0MPB3Map3setGsbE(seen, fp, true);
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(unique_txs, tx);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP214layooo_2dlyers3qif11QifDocument(doc.accounts, doc.categories, unique_txs);
}
function _M0MP214layooo_2dlyers3qif7QifDate7compare(self, other) {
  return self.year !== other.year ? self.year - other.year | 0 : self.month !== other.month ? self.month - other.month | 0 : self.day - other.day | 0;
}
function _M0FP214layooo_2dlyers3qif14sort__by__date(txs) {
  const copy = new _M0TPB5ArrayGRP214layooo_2dlyers3qif11TransactionE([], 0);
  const _bind = txs.len;
  const _bind$2 = txs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const tx = _bind$2[_];
      _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(copy, tx);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const n = copy.len;
  let i = 1;
  while (true) {
    if (i < n) {
      const _bind$3 = i;
      if (_bind$3 < 0 || _bind$3 >= copy.len) {
        $panic();
      }
      const key = copy.buf[_bind$3];
      let j = i - 1 | 0;
      while (true) {
        if (j >= 0) {
          const _bind$4 = j;
          if (_bind$4 < 0 || _bind$4 >= copy.len) {
            $panic();
          }
          const _bind$5 = copy.buf[_bind$4].date;
          const _bind$6 = key.date;
          let should_swap;
          if (_bind$5 === undefined) {
            should_swap = !(_bind$6 === undefined);
          } else {
            const _Some = _bind$5;
            const _dj = _Some;
            if (_bind$6 === undefined) {
              should_swap = false;
            } else {
              const _Some$2 = _bind$6;
              const _dk = _Some$2;
              should_swap = _M0MP214layooo_2dlyers3qif7QifDate7compare(_dj, _dk) > 0;
            }
          }
          if (should_swap) {
            const _bind$7 = j + 1 | 0;
            const _bind$8 = j;
            if (_bind$8 < 0 || _bind$8 >= copy.len) {
              $panic();
            }
            const _bind$9 = copy.buf[_bind$8];
            if (_bind$7 < 0 || _bind$7 >= copy.len) {
              $panic();
            }
            copy.buf[_bind$7] = _bind$9;
            j = j - 1 | 0;
          } else {
            break;
          }
          continue;
        } else {
          break;
        }
      }
      const _bind$4 = j + 1 | 0;
      if (_bind$4 < 0 || _bind$4 >= copy.len) {
        $panic();
      }
      copy.buf[_bind$4] = key;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return copy;
}
function _M0FP214layooo_2dlyers3qif20summarize__by__month(doc) {
  const _bind = [];
  const table = _M0MPB3Map3MapGiRP214layooo_2dlyers3qif10MonthAccumE(new _M0TPB9ArrayViewGUiRP214layooo_2dlyers3qif10MonthAccumEE(_bind, 0, 0), undefined);
  const keys = new _M0TPB5ArrayGiE([], 0);
  const _bind$2 = doc.transactions;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const tx = _bind$4[_];
      _L: {
        const _bind$5 = tx.date;
        let d;
        if (_bind$5 === undefined) {
          break _L;
        } else {
          const _Some = _bind$5;
          d = _Some;
        }
        const _bind$6 = tx.amount;
        let amt;
        if (_bind$6 === undefined) {
          break _L;
        } else {
          const _Some = _bind$6;
          amt = _Some;
        }
        const ym = (Math.imul(d.year, 100) | 0) + d.month | 0;
        const _bind$7 = _M0MPB3Map3getGiRP214layooo_2dlyers3qif10MonthAccumE(table, ym);
        let acc;
        if (_bind$7 === undefined) {
          const fresh = new _M0TP214layooo_2dlyers3qif10MonthAccum(d.year, d.month, 0, 0n, 0n);
          _M0MPB3Map3setGiRP214layooo_2dlyers3qif10MonthAccumE(table, ym, fresh);
          _M0MPC15array5Array4pushGiE(keys, ym);
          acc = fresh;
        } else {
          const _Some = _bind$7;
          acc = _Some;
        }
        acc.count = acc.count + 1 | 0;
        if (BigInt.asIntN(64, amt.cents) >= BigInt.asIntN(64, 0n)) {
          acc.income = BigInt.asUintN(64, acc.income + amt.cents);
        } else {
          acc.expense = BigInt.asUintN(64, acc.expense + BigInt.asUintN(64, -amt.cents));
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4sortGiE(keys);
  const out = new _M0TPB5ArrayGRP214layooo_2dlyers3qif14MonthlySummaryE([], 0);
  const _bind$5 = keys.len;
  const _bind$6 = keys.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const ym = _bind$6[_];
      const _bind$7 = _M0MPB3Map3getGiRP214layooo_2dlyers3qif10MonthAccumE(table, ym);
      if (_bind$7 === undefined) {
      } else {
        const _Some = _bind$7;
        const _acc = _Some;
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(out, new _M0TP214layooo_2dlyers3qif14MonthlySummary(_acc.year, _acc.month, _acc.count, _M0MP214layooo_2dlyers3qif5Money11from__cents(_acc.income), _M0MP214layooo_2dlyers3qif5Money11from__cents(_acc.expense), _M0MP214layooo_2dlyers3qif5Money11from__cents(BigInt.asUintN(64, _acc.income - _acc.expense))));
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP214layooo_2dlyers3qif14parse__cleared(raw) {
  const s = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined));
  return s.length === 0 ? _M0DTP214layooo_2dlyers3qif13ClearedStatus7Unclear__ : s === "*" || (s === "c" || s === "C") ? _M0DTP214layooo_2dlyers3qif13ClearedStatus7Cleared__ : s === "X" || (s === "x" || (s === "R" || s === "r")) ? _M0DTP214layooo_2dlyers3qif13ClearedStatus10Reconciled__ : new _M0DTP214layooo_2dlyers3qif13ClearedStatus7Unknown(s);
}
function _M0FP214layooo_2dlyers3qif24expand__two__digit__year(y, has_apostrophe) {
  return y >= 100 ? y : has_apostrophe ? 2000 + y | 0 : y >= 70 ? 1900 + y | 0 : 2000 + y | 0;
}
function _M0FP214layooo_2dlyers3qif16parse__uint__str(s) {
  const trimmed = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(s, undefined));
  if (trimmed.length === 0) {
    return undefined;
  }
  let acc = 0;
  const _bind = trimmed.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = trimmed.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = trimmed.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (!(_decoded_char >= 48 && _decoded_char <= 57)) {
        return undefined;
      }
      acc = (Math.imul(acc, 10) | 0) + (_decoded_char - 48 | 0) | 0;
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return acc;
}
function _M0FP214layooo_2dlyers3qif19parse__date_2einner(raw, order) {
  const s = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined));
  if (s.length === 0) {
    return undefined;
  }
  const parts = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let has_apostrophe = false;
  let has_dash = false;
  let has_slash = false;
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _L$2: {
        if (_decoded_char === 47 || (_decoded_char === 45 || (_decoded_char === 46 || _decoded_char === 39))) {
          if (_decoded_char === 39) {
            has_apostrophe = true;
          } else {
            if (_decoded_char === 45) {
              has_dash = true;
            } else {
              if (_decoded_char === 47) {
                has_slash = true;
              }
            }
          }
          _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(parts, _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(buf.val, undefined)));
          buf.val = "";
        } else {
          if (_decoded_char === 32) {
            break _L$2;
          } else {
            if (_decoded_char >= 48 && _decoded_char <= 57) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
            } else {
              return undefined;
            }
          }
        }
        break _L$2;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(parts, _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(buf.val, undefined)));
  if (parts.len !== 3) {
    return undefined;
  }
  if (0 >= parts.len) {
    $panic();
  }
  const _bind$2 = _M0FP214layooo_2dlyers3qif16parse__uint__str(parts.buf[0]);
  let a;
  if (_bind$2 === undefined) {
    return undefined;
  } else {
    const _Some = _bind$2;
    a = _Some;
  }
  if (1 >= parts.len) {
    $panic();
  }
  const _bind$3 = _M0FP214layooo_2dlyers3qif16parse__uint__str(parts.buf[1]);
  let b;
  if (_bind$3 === undefined) {
    return undefined;
  } else {
    const _Some = _bind$3;
    b = _Some;
  }
  if (2 >= parts.len) {
    $panic();
  }
  const _bind$4 = _M0FP214layooo_2dlyers3qif16parse__uint__str(parts.buf[2]);
  let c;
  if (_bind$4 === undefined) {
    return undefined;
  } else {
    const _Some = _bind$4;
    c = _Some;
  }
  let candidate;
  let _tmp$2;
  if (0 >= parts.len) {
    $panic();
  }
  if (parts.buf[0].length === 4) {
    _tmp$2 = has_dash || !has_slash;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    candidate = new _M0TP214layooo_2dlyers3qif7QifDate(a, b, c);
  } else {
    switch (order) {
      case 0: {
        candidate = new _M0TP214layooo_2dlyers3qif7QifDate(_M0FP214layooo_2dlyers3qif24expand__two__digit__year(c, has_apostrophe), a, b);
        break;
      }
      case 1: {
        candidate = new _M0TP214layooo_2dlyers3qif7QifDate(_M0FP214layooo_2dlyers3qif24expand__two__digit__year(c, has_apostrophe), b, a);
        break;
      }
      default: {
        candidate = new _M0TP214layooo_2dlyers3qif7QifDate(_M0FP214layooo_2dlyers3qif24expand__two__digit__year(a, has_apostrophe), b, c);
      }
    }
  }
  return _M0MP214layooo_2dlyers3qif7QifDate9is__valid(candidate) ? candidate : undefined;
}
function _M0FP214layooo_2dlyers3qif12parse__money(raw) {
  let s = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined));
  if (s.length === 0) {
    return undefined;
  }
  let neg = false;
  if (_M0MPC16string6String11has__prefix(s, _M0FP214layooo_2dlyers3qif12parse__moneyN6recordS1648) && (_M0MPC16string6String11has__suffix(s, _M0FP214layooo_2dlyers3qif12parse__moneyN6recordS1649) && s.length >= 3)) {
    neg = true;
    const _bind = s;
    const _bind$2 = s.length - 1 | 0;
    const _bind$3 = _bind.length;
    const _bind$4 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind, 0, _bind$3, 1);
    const _bind$5 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind, 0, _bind$4, _bind$3, _bind$2);
    s = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(new _M0TPC16string10StringView(_bind, _bind$4, _bind$5), undefined));
  }
  let idx = 0;
  const chars = _M0MPC16string6String9to__array(s);
  const len = chars.len;
  while (true) {
    if (idx < len) {
      const _bind = idx;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const ch = chars.buf[_bind];
      if (ch === 45) {
        neg = !neg;
        idx = idx + 1 | 0;
      } else {
        if (ch === 43 || (ch === 36 || ch === 32)) {
          idx = idx + 1 | 0;
        } else {
          break;
        }
      }
      continue;
    } else {
      break;
    }
  }
  if (idx >= len) {
    return undefined;
  }
  let major = 0n;
  let saw_digit = false;
  let in_frac = false;
  const frac_digits = new _M0TPB5ArrayGiE([], 0);
  while (true) {
    if (idx < len) {
      const _bind = idx;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const ch = chars.buf[_bind];
      if (ch === 44) {
        if (in_frac) {
          return undefined;
        }
        idx = idx + 1 | 0;
        continue;
      }
      if (ch === 46) {
        if (in_frac) {
          return undefined;
        }
        in_frac = true;
        idx = idx + 1 | 0;
        continue;
      }
      if (ch >= 48 && ch <= 57) {
        saw_digit = true;
        const d = ch - 48 | 0;
        if (in_frac) {
          _M0MPC15array5Array4pushGiE(frac_digits, d);
        } else {
          major = BigInt.asUintN(64, BigInt.asUintN(64, major * 10n) + BigInt.asUintN(64, BigInt(d)));
        }
        idx = idx + 1 | 0;
      } else {
        return undefined;
      }
      continue;
    } else {
      break;
    }
  }
  if (!saw_digit) {
    return undefined;
  }
  let d1;
  if (frac_digits.len >= 1) {
    if (0 >= frac_digits.len) {
      $panic();
    }
    d1 = frac_digits.buf[0];
  } else {
    d1 = 0;
  }
  let d2;
  if (frac_digits.len >= 2) {
    if (1 >= frac_digits.len) {
      $panic();
    }
    d2 = frac_digits.buf[1];
  } else {
    d2 = 0;
  }
  let cents = BigInt.asUintN(64, BigInt.asUintN(64, major * 100n) + BigInt.asUintN(64, BigInt((Math.imul(d1, 10) | 0) + d2 | 0)));
  let _tmp;
  if (frac_digits.len >= 3) {
    if (2 >= frac_digits.len) {
      $panic();
    }
    _tmp = frac_digits.buf[2] >= 5;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    cents = BigInt.asUintN(64, cents + 1n);
  }
  const signed = neg ? BigInt.asUintN(64, -cents) : cents;
  return new _M0TP214layooo_2dlyers3qif5Money(signed);
}
function _M0FP214layooo_2dlyers3qif22parse__section__header(raw_line) {
  const s = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw_line, undefined));
  if (!_M0MPC16string6String11has__prefix(s, _M0FP214layooo_2dlyers3qif22parse__section__headerN6recordS1676)) {
    return undefined;
  }
  const _bind = s.length;
  const _bind$2 = _M0MPC16string6String28unsafe__clamp__start__offset(s, 0, _bind, 1);
  const body = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(new _M0TPC16string10StringView(s, _bind$2, _bind), undefined));
  const lower = _M0MPC16string6String9to__lower(body);
  if (lower === "account") {
    return _M0DTP214layooo_2dlyers3qif11SectionType7Account__;
  }
  if (_M0MPC16string6String11has__prefix(lower, _M0FP214layooo_2dlyers3qif22parse__section__headerN6recordS1677)) {
    const _bind$3 = body.length;
    const _bind$4 = _M0MPC16string6String28unsafe__clamp__start__offset(body, 0, _bind$3, 5);
    const rest = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(new _M0TPC16string10StringView(body, _bind$4, _bind$3), undefined));
    const rlow = _M0MPC16string6String9to__lower(rest);
    return rlow === "bank" ? _M0DTP214layooo_2dlyers3qif11SectionType4Bank__ : rlow === "ccard" ? _M0DTP214layooo_2dlyers3qif11SectionType5CCard__ : rlow === "cash" ? _M0DTP214layooo_2dlyers3qif11SectionType4Cash__ : rlow === "oth a" ? _M0DTP214layooo_2dlyers3qif11SectionType4OthA__ : rlow === "oth l" ? _M0DTP214layooo_2dlyers3qif11SectionType4OthL__ : rlow === "invst" ? _M0DTP214layooo_2dlyers3qif11SectionType5Invst__ : rlow === "cat" ? _M0DTP214layooo_2dlyers3qif11SectionType3Cat__ : new _M0DTP214layooo_2dlyers3qif11SectionType7Unknown(rest);
  } else {
    return undefined;
  }
}
function _M0FP214layooo_2dlyers3qif12split__lines(input) {
  let cleaned;
  if (_M0MPC16string6String11has__prefix(input, _M0FP214layooo_2dlyers3qif12split__linesN6recordS1688)) {
    const _bind = input.length;
    const _bind$2 = _M0MPC16string6String28unsafe__clamp__start__offset(input, 0, _bind, 1);
    cleaned = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(input, _bind$2, _bind));
  } else {
    cleaned = input;
  }
  const lines = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const chars = _M0MPC16string6String9to__array(cleaned);
  const len = chars.len;
  let i = 0;
  while (true) {
    if (i < len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const ch = chars.buf[_bind];
      if (ch === 13) {
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(lines, buf.val);
        buf.val = "";
        let _tmp;
        if ((i + 1 | 0) < len) {
          const _bind$2 = i + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp = chars.buf[_bind$2] === 10;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          i = i + 2 | 0;
        } else {
          i = i + 1 | 0;
        }
      } else {
        if (ch === 10) {
          _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(lines, buf.val);
          buf.val = "";
          i = i + 1 | 0;
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, ch);
          i = i + 1 | 0;
        }
      }
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(lines, buf.val);
  return lines;
}
function _M0MP214layooo_2dlyers3qif10AccBuilder3new(start_line) {
  return new _M0TP214layooo_2dlyers3qif10AccBuilder("", "", "", undefined, undefined, undefined, start_line, false);
}
function _M0MP214layooo_2dlyers3qif10CatBuilder3new(start_line) {
  return new _M0TP214layooo_2dlyers3qif10CatBuilder("", "", false, false, false, undefined, "", start_line, false);
}
function _M0MP214layooo_2dlyers3qif9TxBuilder12flush__split(self) {
  const _bind = self.cur_split_cat;
  if (_bind === undefined) {
    _L: {
      if (self.cur_split_memo.length > 0) {
        break _L;
      } else {
        const _bind$2 = self.cur_split_amt;
        if (_bind$2 === undefined) {
          return;
        } else {
          break _L;
        }
      }
    }
    _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(self.splits, new _M0TP214layooo_2dlyers3qif9SplitItem("", self.cur_split_memo, self.cur_split_amt, self.cur_split_line));
    self.cur_split_memo = "";
    self.cur_split_amt = undefined;
    self.cur_split_line = 0;
    return;
  } else {
    const _Some = _bind;
    const _cat = _Some;
    _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(self.splits, new _M0TP214layooo_2dlyers3qif9SplitItem(_cat, self.cur_split_memo, self.cur_split_amt, self.cur_split_line));
    self.cur_split_cat = undefined;
    self.cur_split_memo = "";
    self.cur_split_amt = undefined;
    self.cur_split_line = 0;
    return;
  }
}
function _M0MP214layooo_2dlyers3qif9TxBuilder5build(self) {
  _M0MP214layooo_2dlyers3qif9TxBuilder12flush__split(self);
  return new _M0TP214layooo_2dlyers3qif11Transaction(self.section, self.account_name, self.date, self.amount, self.u_amount, self.payee, self.memo, self.category, self.number, self.cleared, self.address, self.splits, self.security, self.action, self.price, self.quantity, self.commission, self.start_line);
}
function _M0MP214layooo_2dlyers3qif9TxBuilder3new(section, account_name, start_line) {
  return new _M0TP214layooo_2dlyers3qif9TxBuilder(section, account_name, undefined, undefined, undefined, "", "", "", "", _M0DTP214layooo_2dlyers3qif13ClearedStatus7Unclear__, new _M0TPB5ArrayGsE([], 0), new _M0TPB5ArrayGRP214layooo_2dlyers3qif9SplitItemE([], 0), undefined, "", undefined, 0, "", "", undefined, "", undefined, start_line, false);
}
function _M0FP214layooo_2dlyers3qif13parse_2einner(input, date_order) {
  const lines = _M0FP214layooo_2dlyers3qif12split__lines(input);
  const accounts = new _M0TPB5ArrayGRP214layooo_2dlyers3qif13AccountRecordE([], 0);
  const categories = new _M0TPB5ArrayGRP214layooo_2dlyers3qif14CategoryRecordE([], 0);
  const transactions = new _M0TPB5ArrayGRP214layooo_2dlyers3qif11TransactionE([], 0);
  const diagnostics = new _M0TPB5ArrayGRP214layooo_2dlyers3qif10DiagnosticE([], 0);
  let cur_section = undefined;
  let cur_account_name = "";
  let tx_builder = undefined;
  let acc_builder = undefined;
  let cat_builder = undefined;
  const _bind = lines.len;
  const _bind$2 = lines.buf;
  let _tmp = 0;
  while (true) {
    const idx = _tmp;
    if (idx < _bind) {
      const raw_line = _bind$2[idx];
      _L: {
        const line_no = idx + 1 | 0;
        const trimmed = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw_line, undefined));
        if (trimmed.length === 0) {
          break _L;
        }
        if (_M0MPC16string6String11has__prefix(trimmed, _M0FP214layooo_2dlyers3qif13parse_2einnerN6recordS1714)) {
          const _bind$3 = tx_builder;
          if (_bind$3 === undefined) {
          } else {
            const _Some = _bind$3;
            const _tb = _Some;
            if (_tb.has_fields) {
              _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(1, "UNTERMINATED_RECORD", _tb.start_line, `Transaction record starting at line ${_M0MPC13int3Int18to__string_2einner(_tb.start_line, 10)} was not terminated with '^' before next section header.`));
              _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(transactions, _M0MP214layooo_2dlyers3qif9TxBuilder5build(_tb));
            }
          }
          tx_builder = undefined;
          const _bind$4 = acc_builder;
          if (_bind$4 === undefined) {
          } else {
            const _Some = _bind$4;
            const _ab = _Some;
            if (_ab.has_fields) {
              _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(1, "UNTERMINATED_RECORD", _ab.start_line, "Account record was not terminated with '^' before next section header."));
              if (_ab.name.length > 0) {
                cur_account_name = _ab.name;
              }
              _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(accounts, new _M0TP214layooo_2dlyers3qif13AccountRecord(_ab.name, _ab.account_type, _ab.description, _ab.credit_limit, _ab.statement_balance, _ab.statement_date, _ab.start_line));
            }
          }
          acc_builder = undefined;
          const _bind$5 = cat_builder;
          if (_bind$5 === undefined) {
          } else {
            const _Some = _bind$5;
            const _cb = _Some;
            if (_cb.has_fields) {
              _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(categories, new _M0TP214layooo_2dlyers3qif14CategoryRecord(_cb.name, _cb.description, _cb.tax_related, _cb.is_income, _cb.is_expense, _cb.budget_amount, _cb.tax_schedule, _cb.start_line));
            }
          }
          cat_builder = undefined;
          const _bind$6 = _M0FP214layooo_2dlyers3qif22parse__section__header(trimmed);
          if (_bind$6 === undefined) {
          } else {
            const _Some = _bind$6;
            const _sec = _Some;
            cur_section = _sec;
          }
          break _L;
        }
        if (trimmed === "^") {
          const _bind$3 = cur_section;
          if (_bind$3 === undefined) {
            _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(1, "MISSING_SECTION_HEADER", line_no, "Encountered record terminator '^' before any '!Type:' header."));
          } else {
            const _Some = _bind$3;
            const _x = _Some;
            switch (_x.$tag) {
              case 7: {
                const _bind$4 = acc_builder;
                if (_bind$4 === undefined) {
                } else {
                  const _Some$2 = _bind$4;
                  const _ab = _Some$2;
                  if (_ab.has_fields) {
                    if (_ab.name.length > 0) {
                      cur_account_name = _ab.name;
                    }
                    _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(accounts, new _M0TP214layooo_2dlyers3qif13AccountRecord(_ab.name, _ab.account_type, _ab.description, _ab.credit_limit, _ab.statement_balance, _ab.statement_date, _ab.start_line));
                  }
                }
                acc_builder = undefined;
                break;
              }
              case 6: {
                const _bind$5 = cat_builder;
                if (_bind$5 === undefined) {
                } else {
                  const _Some$2 = _bind$5;
                  const _cb = _Some$2;
                  if (_cb.has_fields) {
                    _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(categories, new _M0TP214layooo_2dlyers3qif14CategoryRecord(_cb.name, _cb.description, _cb.tax_related, _cb.is_income, _cb.is_expense, _cb.budget_amount, _cb.tax_schedule, _cb.start_line));
                  }
                }
                cat_builder = undefined;
                break;
              }
              default: {
                const _bind$6 = tx_builder;
                if (_bind$6 === undefined) {
                } else {
                  const _Some$2 = _bind$6;
                  const _tb = _Some$2;
                  if (_tb.has_fields) {
                    _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(transactions, _M0MP214layooo_2dlyers3qif9TxBuilder5build(_tb));
                  }
                }
                tx_builder = undefined;
              }
            }
          }
          break _L;
        }
        const _bind$3 = cur_section;
        let active_section;
        if (_bind$3 === undefined) {
          _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(0, "MISSING_SECTION_HEADER", line_no, "Data field encountered before any '!Type:' or '!Account' header; assuming !Type:Bank."));
          cur_section = _M0DTP214layooo_2dlyers3qif11SectionType4Bank__;
          active_section = _M0DTP214layooo_2dlyers3qif11SectionType4Bank__;
        } else {
          const _Some = _bind$3;
          active_section = _Some;
        }
        const chars = _M0MPC16string6String9to__array(raw_line);
        if (0 >= chars.len) {
          $panic();
        }
        const code_char = chars.buf[0];
        let val;
        if (raw_line.length > 1) {
          const _bind$4 = raw_line.length;
          const _bind$5 = _M0MPC16string6String28unsafe__clamp__start__offset(raw_line, 0, _bind$4, 1);
          val = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView9trim__end(new _M0TPC16string10StringView(raw_line, _bind$5, _bind$4), undefined));
        } else {
          val = "";
        }
        switch (active_section.$tag) {
          case 7: {
            const _bind$4 = acc_builder;
            let ab;
            if (_bind$4 === undefined) {
              const fresh = _M0MP214layooo_2dlyers3qif10AccBuilder3new(line_no);
              acc_builder = fresh;
              ab = fresh;
            } else {
              const _Some = _bind$4;
              ab = _Some;
            }
            ab.has_fields = true;
            switch (code_char) {
              case 78: {
                ab.name = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(val, undefined));
                break;
              }
              case 84: {
                ab.account_type = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(val, undefined));
                break;
              }
              case 68: {
                ab.description = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(val, undefined));
                break;
              }
              case 76: {
                const _bind$5 = _M0FP214layooo_2dlyers3qif12parse__money(val);
                if (_bind$5 === undefined) {
                  _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(0, "INVALID_MONEY", line_no, `Invalid credit limit amount: ${val}`));
                } else {
                  const _Some = _bind$5;
                  const _m = _Some;
                  ab.credit_limit = _m;
                }
                break;
              }
              case 36: {
                const _bind$6 = _M0FP214layooo_2dlyers3qif12parse__money(val);
                if (_bind$6 === undefined) {
                  _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(0, "INVALID_MONEY", line_no, `Invalid statement balance amount: ${val}`));
                } else {
                  const _Some = _bind$6;
                  const _m = _Some;
                  ab.statement_balance = _m;
                }
                break;
              }
              case 47: {
                const _bind$7 = _M0FP214layooo_2dlyers3qif19parse__date_2einner(val, date_order);
                if (_bind$7 === undefined) {
                  _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(0, "INVALID_DATE", line_no, `Invalid statement date: ${val}`));
                } else {
                  const _Some = _bind$7;
                  const _d = _Some;
                  ab.statement_date = _d;
                }
                break;
              }
              default: {
                _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(1, "UNKNOWN_FIELD", line_no, `Unknown field code '${_M0IPC14char4CharPB4Show10to__string(code_char)}' in !Account section.`));
              }
            }
            break;
          }
          case 6: {
            const _bind$8 = cat_builder;
            let cb;
            if (_bind$8 === undefined) {
              const fresh = _M0MP214layooo_2dlyers3qif10CatBuilder3new(line_no);
              cat_builder = fresh;
              cb = fresh;
            } else {
              const _Some = _bind$8;
              cb = _Some;
            }
            cb.has_fields = true;
            switch (code_char) {
              case 78: {
                cb.name = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(val, undefined));
                break;
              }
              case 68: {
                cb.description = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(val, undefined));
                break;
              }
              case 84: {
                cb.tax_related = true;
                break;
              }
              case 73: {
                cb.is_income = true;
                break;
              }
              case 69: {
                cb.is_expense = true;
                break;
              }
              case 66: {
                const _bind$9 = _M0FP214layooo_2dlyers3qif12parse__money(val);
                if (_bind$9 === undefined) {
                  _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(0, "INVALID_MONEY", line_no, `Invalid budget amount: ${val}`));
                } else {
                  const _Some = _bind$9;
                  const _m = _Some;
                  cb.budget_amount = _m;
                }
                break;
              }
              case 82: {
                cb.tax_schedule = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(val, undefined));
                break;
              }
              default: {
                _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(1, "UNKNOWN_FIELD", line_no, `Unknown field code '${_M0IPC14char4CharPB4Show10to__string(code_char)}' in !Type:Cat section.`));
              }
            }
            break;
          }
          default: {
            const _bind$10 = tx_builder;
            let tb;
            if (_bind$10 === undefined) {
              const fresh = _M0MP214layooo_2dlyers3qif9TxBuilder3new(active_section, cur_account_name, line_no);
              tx_builder = fresh;
              tb = fresh;
            } else {
              const _Some = _bind$10;
              tb = _Some;
            }
            tb.has_fields = true;
            switch (code_char) {
              case 68: {
                const _bind$11 = _M0FP214layooo_2dlyers3qif19parse__date_2einner(val, date_order);
                if (_bind$11 === undefined) {
                  _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(0, "INVALID_DATE", line_no, `Invalid transaction date: ${val}`));
                } else {
                  const _Some = _bind$11;
                  const _d = _Some;
                  tb.date = _d;
                }
                break;
              }
              case 84: {
                const _bind$12 = _M0FP214layooo_2dlyers3qif12parse__money(val);
                if (_bind$12 === undefined) {
                  _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(0, "INVALID_MONEY", line_no, `Invalid transaction amount (T): ${val}`));
                } else {
                  const _Some = _bind$12;
                  const _m = _Some;
                  tb.amount = _m;
                }
                break;
              }
              case 85: {
                const _bind$13 = _M0FP214layooo_2dlyers3qif12parse__money(val);
                if (_bind$13 === undefined) {
                  _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(0, "INVALID_MONEY", line_no, `Invalid transaction amount (U): ${val}`));
                } else {
                  const _Some = _bind$13;
                  const _m = _Some;
                  tb.u_amount = _m;
                  const _bind$14 = tb.amount;
                  if (_bind$14 === undefined) {
                    tb.amount = _m;
                  }
                }
                break;
              }
              case 80: {
                tb.payee = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(val, undefined));
                break;
              }
              case 77: {
                tb.memo = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(val, undefined));
                break;
              }
              case 76: {
                tb.category = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(val, undefined));
                break;
              }
              case 78: {
                if (_M0IP214layooo_2dlyers3qif11SectionTypePB2Eq5equal(active_section, _M0DTP214layooo_2dlyers3qif11SectionType5Invst__)) {
                  tb.action = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(val, undefined));
                } else {
                  tb.number = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(val, undefined));
                }
                break;
              }
              case 67: {
                tb.cleared = _M0FP214layooo_2dlyers3qif14parse__cleared(val);
                break;
              }
              case 65: {
                _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(tb.address, _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(val, undefined)));
                break;
              }
              case 83: {
                _M0MP214layooo_2dlyers3qif9TxBuilder12flush__split(tb);
                tb.cur_split_cat = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(val, undefined));
                tb.cur_split_line = line_no;
                break;
              }
              case 69: {
                if (tb.cur_split_line === 0) {
                  tb.cur_split_line = line_no;
                }
                tb.cur_split_memo = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(val, undefined));
                break;
              }
              case 36: {
                if (tb.cur_split_line === 0) {
                  tb.cur_split_line = line_no;
                }
                const _bind$14 = _M0FP214layooo_2dlyers3qif12parse__money(val);
                if (_bind$14 === undefined) {
                  _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(0, "INVALID_MONEY", line_no, `Invalid split amount ($): ${val}`));
                } else {
                  const _Some = _bind$14;
                  const _m = _Some;
                  tb.cur_split_amt = _m;
                }
                break;
              }
              case 89: {
                tb.security = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(val, undefined));
                break;
              }
              case 73: {
                const _bind$15 = _M0FP214layooo_2dlyers3qif12parse__money(val);
                if (_bind$15 === undefined) {
                  _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(0, "INVALID_MONEY", line_no, `Invalid investment price (I): ${val}`));
                } else {
                  const _Some = _bind$15;
                  const _m = _Some;
                  tb.price = _m;
                }
                break;
              }
              case 81: {
                tb.quantity = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(val, undefined));
                break;
              }
              case 79: {
                const _bind$16 = _M0FP214layooo_2dlyers3qif12parse__money(val);
                if (_bind$16 === undefined) {
                  _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(0, "INVALID_MONEY", line_no, `Invalid commission amount (O): ${val}`));
                } else {
                  const _Some = _bind$16;
                  const _m = _Some;
                  tb.commission = _m;
                }
                break;
              }
              default: {
                _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(1, "UNKNOWN_FIELD", line_no, `Unknown field code '${_M0IPC14char4CharPB4Show10to__string(code_char)}' in transaction.`));
              }
            }
          }
        }
        break _L;
      }
      _tmp = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$3 = tx_builder;
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _tb = _Some;
    if (_tb.has_fields) {
      _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(1, "UNTERMINATED_RECORD", _tb.start_line, "Transaction record at end of file was not terminated with '^'."));
      _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(transactions, _M0MP214layooo_2dlyers3qif9TxBuilder5build(_tb));
    }
  }
  const _bind$4 = acc_builder;
  if (_bind$4 === undefined) {
  } else {
    const _Some = _bind$4;
    const _ab = _Some;
    if (_ab.has_fields) {
      _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diagnostics, new _M0TP214layooo_2dlyers3qif10Diagnostic(1, "UNTERMINATED_RECORD", _ab.start_line, "Account record at end of file was not terminated with '^'."));
      _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(accounts, new _M0TP214layooo_2dlyers3qif13AccountRecord(_ab.name, _ab.account_type, _ab.description, _ab.credit_limit, _ab.statement_balance, _ab.statement_date, _ab.start_line));
    }
  }
  const _bind$5 = cat_builder;
  if (_bind$5 === undefined) {
  } else {
    const _Some = _bind$5;
    const _cb = _Some;
    if (_cb.has_fields) {
      _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(categories, new _M0TP214layooo_2dlyers3qif14CategoryRecord(_cb.name, _cb.description, _cb.tax_related, _cb.is_income, _cb.is_expense, _cb.budget_amount, _cb.tax_schedule, _cb.start_line));
    }
  }
  return new _M0TP214layooo_2dlyers3qif11ParseResult(new _M0TP214layooo_2dlyers3qif11QifDocument(accounts, categories, transactions), diagnostics);
}
function _M0FP214layooo_2dlyers3qif8validate(doc) {
  const diags = new _M0TPB5ArrayGRP214layooo_2dlyers3qif10DiagnosticE([], 0);
  const _bind = doc.transactions;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const tx = _bind$3[_];
      const _bind$4 = tx.date;
      if (_bind$4 === undefined) {
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diags, new _M0TP214layooo_2dlyers3qif10Diagnostic(0, "MISSING_DATE", tx.start_line, `Transaction at line ${_M0MPC13int3Int18to__string_2einner(tx.start_line, 10)} is missing a valid date (D).`));
      }
      const _bind$5 = tx.amount;
      if (_bind$5 === undefined) {
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diags, new _M0TP214layooo_2dlyers3qif10Diagnostic(0, "MISSING_AMOUNT", tx.start_line, `Transaction at line ${_M0MPC13int3Int18to__string_2einner(tx.start_line, 10)} is missing an amount (T/U).`));
      }
      const _bind$6 = tx.amount;
      const _bind$7 = tx.u_amount;
      if (_bind$6 === undefined) {
      } else {
        const _Some = _bind$6;
        const _t = _Some;
        if (_bind$7 === undefined) {
        } else {
          const _Some$2 = _bind$7;
          const _u = _Some$2;
          if (_M0IP016_24default__implPB2Eq10not__equalGRP214layooo_2dlyers3qif5MoneyE(_t, _u)) {
            _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diags, new _M0TP214layooo_2dlyers3qif10Diagnostic(0, "AMOUNT_TU_MISMATCH", tx.start_line, `Transaction T amount (${_M0MP214layooo_2dlyers3qif5Money6format(_t)}) does not match U amount (${_M0MP214layooo_2dlyers3qif5Money6format(_u)}).`));
          }
        }
      }
      if (tx.splits.len > 0) {
        let split_sum = _M0MP214layooo_2dlyers3qif5Money4zeroN6recordS1288;
        let all_present = true;
        const _bind$8 = tx.splits;
        const _bind$9 = _bind$8.len;
        const _bind$10 = _bind$8.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$9) {
            const sp = _bind$10[_$2];
            const _bind$11 = sp.amount;
            if (_bind$11 === undefined) {
              all_present = false;
              _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diags, new _M0TP214layooo_2dlyers3qif10Diagnostic(0, "SPLIT_MISSING_AMOUNT", sp.line, `Split item at line ${_M0MPC13int3Int18to__string_2einner(sp.line, 10)} is missing a '$' amount.`));
            } else {
              const _Some = _bind$11;
              const _m = _Some;
              split_sum = _M0MP214layooo_2dlyers3qif5Money3add(split_sum, _m);
            }
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (all_present) {
          const _bind$11 = tx.amount;
          if (_bind$11 === undefined) {
          } else {
            const _Some = _bind$11;
            const _total = _Some;
            if (_M0IP016_24default__implPB2Eq10not__equalGRP214layooo_2dlyers3qif5MoneyE(split_sum, _total)) {
              _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(diags, new _M0TP214layooo_2dlyers3qif10Diagnostic(0, "SPLIT_SUM_MISMATCH", tx.start_line, `Split items sum to ${_M0MP214layooo_2dlyers3qif5Money6format(split_sum)} but transaction total is ${_M0MP214layooo_2dlyers3qif5Money6format(_total)}.`));
            }
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return diags;
}
function _M0FP214layooo_2dlyers3qif28parse__and__validate_2einner(input, date_order) {
  const res = _M0FP214layooo_2dlyers3qif13parse_2einner(input, date_order);
  const val_diags = _M0FP214layooo_2dlyers3qif8validate(res.document);
  const all_diags = new _M0TPB5ArrayGRP214layooo_2dlyers3qif10DiagnosticE([], 0);
  const _bind = res.diagnostics;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const d = _bind$3[_];
      _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(all_diags, d);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = val_diags.len;
  const _bind$5 = val_diags.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const d = _bind$5[_];
      _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(all_diags, d);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP214layooo_2dlyers3qif11ParseResult(res.document, all_diags);
}
function _M0FP214layooo_2dlyers3qif20parse__and__validate(input, date_order$46$opt) {
  let date_order;
  if (date_order$46$opt === undefined) {
    date_order = 0;
  } else {
    const _Some = date_order$46$opt;
    date_order = _Some;
  }
  return _M0FP214layooo_2dlyers3qif28parse__and__validate_2einner(input, date_order);
}
function _M0MP214layooo_2dlyers3qif11QifDocument5stats(self) {
  let split_tx = 0;
  let inc = 0n;
  let exp = 0n;
  const _bind = self.transactions;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const tx = _bind$3[_];
      if (tx.splits.len > 0) {
        split_tx = split_tx + 1 | 0;
      }
      const _bind$4 = tx.amount;
      if (_bind$4 === undefined) {
      } else {
        const _Some = _bind$4;
        const _m = _Some;
        if (BigInt.asIntN(64, _m.cents) >= BigInt.asIntN(64, 0n)) {
          inc = BigInt.asUintN(64, inc + _m.cents);
        } else {
          exp = BigInt.asUintN(64, exp + BigInt.asUintN(64, -_m.cents));
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP214layooo_2dlyers3qif13DocumentStats(self.accounts.len, self.categories.len, self.transactions.len, split_tx, _M0MP214layooo_2dlyers3qif5Money11from__cents(inc), _M0MP214layooo_2dlyers3qif5Money11from__cents(exp), _M0MP214layooo_2dlyers3qif5Money11from__cents(BigInt.asUintN(64, inc - exp)));
}
function _M0FP214layooo_2dlyers3qif18to__ledger_2einner(doc, default_account, currency) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = doc.transactions;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const tx = _bind$3[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 10);
      }
      const _bind$4 = tx.date;
      let date_s;
      if (_bind$4 === undefined) {
        date_s = "1970/01/01";
      } else {
        const _Some = _bind$4;
        const _d = _Some;
        date_s = `${_M0FP214layooo_2dlyers3qif4pad4(_d.year)}/${_M0FP214layooo_2dlyers3qif4pad2(_d.month)}/${_M0FP214layooo_2dlyers3qif4pad2(_d.day)}`;
      }
      const _bind$5 = tx.cleared;
      let flag;
      switch (_bind$5.$tag) {
        case 1: {
          flag = " * ";
          break;
        }
        case 2: {
          flag = " * ";
          break;
        }
        default: {
          flag = " ! ";
        }
      }
      let payee;
      const _bind$6 = _M0MPC16string6String4trim(tx.payee, undefined);
      if ((_bind$6.end - _bind$6.start | 0) > 0) {
        payee = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(tx.payee, undefined));
      } else {
        payee = "Unknown Payee";
      }
      const _p = `${date_s}${flag}${payee}\n`;
      out.val = `${out.val}${_p}`;
      const _bind$7 = _M0MPC16string6String4trim(tx.memo, undefined);
      if ((_bind$7.end - _bind$7.start | 0) > 0) {
        const _p$2 = `    ; ${_M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(tx.memo, undefined))}\n`;
        out.val = `${out.val}${_p$2}`;
      }
      const main_acc = tx.account_name.length > 0 ? `Assets:${_M0FP214layooo_2dlyers3qif28sanitize__beancount__segment(tx.account_name)}` : default_account;
      const _bind$8 = tx.amount;
      let amt;
      if (_bind$8 === undefined) {
        amt = _M0MP214layooo_2dlyers3qif5Money4zeroN6recordS1288;
      } else {
        const _Some = _bind$8;
        amt = _Some;
      }
      const _p$2 = `    ${main_acc}    ${currency}${_M0MP214layooo_2dlyers3qif5Money6format(amt)}\n`;
      out.val = `${out.val}${_p$2}`;
      if (tx.splits.len > 0) {
        const _bind$9 = tx.splits;
        const _bind$10 = _bind$9.len;
        const _bind$11 = _bind$9.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$10) {
            const sp = _bind$11[_];
            const _bind$12 = sp.amount;
            let sp_amt;
            if (_bind$12 === undefined) {
              sp_amt = _M0MP214layooo_2dlyers3qif5Money4zeroN6recordS1288;
            } else {
              const _Some = _bind$12;
              sp_amt = _Some;
            }
            const offset = _M0MP214layooo_2dlyers3qif5Money3neg(sp_amt);
            const acc = _M0FP214layooo_2dlyers3qif32category__to__beancount__account(sp.category, BigInt.asIntN(64, sp_amt.cents) > BigInt.asIntN(64, 0n));
            const _p$3 = `    ${acc}    ${currency}${_M0MP214layooo_2dlyers3qif5Money6format(offset)}\n`;
            out.val = `${out.val}${_p$3}`;
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        const offset = _M0MP214layooo_2dlyers3qif5Money3neg(amt);
        const acc = _M0FP214layooo_2dlyers3qif32category__to__beancount__account(tx.category, BigInt.asIntN(64, amt.cents) > BigInt.asIntN(64, 0n));
        const _p$3 = `    ${acc}    ${currency}${_M0MP214layooo_2dlyers3qif5Money6format(offset)}\n`;
        out.val = `${out.val}${_p$3}`;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP214layooo_2dlyers3qif15find__transfers(doc) {
  const out = new _M0TPB5ArrayGRP214layooo_2dlyers3qif11TransactionE([], 0);
  const _bind = doc.transactions;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const tx = _bind$3[_];
      const cat = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(tx.category, undefined));
      let is_transfer = _M0MPC16string6String11has__prefix(cat, _M0FP214layooo_2dlyers3qif15find__transfersN6recordS1918) && (_M0MPC16string6String11has__suffix(cat, _M0FP214layooo_2dlyers3qif15find__transfersN6recordS1919) && cat.length >= 3);
      if (!is_transfer) {
        const _bind$4 = tx.splits;
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$5) {
            const sp = _bind$6[_$2];
            const sc = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(sp.category, undefined));
            if (_M0MPC16string6String11has__prefix(sc, _M0FP214layooo_2dlyers3qif15find__transfersN6recordS1920) && (_M0MPC16string6String11has__suffix(sc, _M0FP214layooo_2dlyers3qif15find__transfersN6recordS1921) && sc.length >= 3)) {
              is_transfer = true;
              break;
            }
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      if (is_transfer) {
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(out, tx);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP214layooo_2dlyers3qif12json__escape(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  return buf.val;
}
function _M0FP214layooo_2dlyers3qif15json__opt__date(d) {
  if (d === undefined) {
    return "null";
  } else {
    const _Some = d;
    const _v = _Some;
    return _M0FP214layooo_2dlyers3qif12json__escape(_M0MP214layooo_2dlyers3qif7QifDate7to__iso(_v));
  }
}
function _M0FP214layooo_2dlyers3qif16json__opt__money(m) {
  if (m === undefined) {
    return "null";
  } else {
    const _Some = m;
    const _v = _Some;
    return `{\"cents\":${_M0MPC15int645Int6418to__string_2einner(_v.cents, 10)},\"formatted\":${_M0FP214layooo_2dlyers3qif12json__escape(_M0MP214layooo_2dlyers3qif5Money6format(_v))}}`;
  }
}
function _M0FP214layooo_2dlyers3qif8to__json(doc) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"accounts\":[";
  out.val = `${out.val}${_p}`;
  const _bind = doc.accounts;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const acc = _bind$3[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      const _p$2 = "{\"name\":";
      out.val = `${out.val}${_p$2}`;
      const _p$3 = _M0FP214layooo_2dlyers3qif12json__escape(acc.name);
      out.val = `${out.val}${_p$3}`;
      const _p$4 = ",\"account_type\":";
      out.val = `${out.val}${_p$4}`;
      const _p$5 = _M0FP214layooo_2dlyers3qif12json__escape(acc.account_type);
      out.val = `${out.val}${_p$5}`;
      const _p$6 = ",\"description\":";
      out.val = `${out.val}${_p$6}`;
      const _p$7 = _M0FP214layooo_2dlyers3qif12json__escape(acc.description);
      out.val = `${out.val}${_p$7}`;
      const _p$8 = ",\"credit_limit\":";
      out.val = `${out.val}${_p$8}`;
      const _p$9 = _M0FP214layooo_2dlyers3qif16json__opt__money(acc.credit_limit);
      out.val = `${out.val}${_p$9}`;
      const _p$10 = ",\"statement_balance\":";
      out.val = `${out.val}${_p$10}`;
      const _p$11 = _M0FP214layooo_2dlyers3qif16json__opt__money(acc.statement_balance);
      out.val = `${out.val}${_p$11}`;
      const _p$12 = ",\"statement_date\":";
      out.val = `${out.val}${_p$12}`;
      const _p$13 = _M0FP214layooo_2dlyers3qif15json__opt__date(acc.statement_date);
      out.val = `${out.val}${_p$13}`;
      _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$2 = "],\"categories\":[";
  out.val = `${out.val}${_p$2}`;
  const _bind$4 = doc.categories;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$5) {
      const cat = _bind$6[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      const _p$3 = "{\"name\":";
      out.val = `${out.val}${_p$3}`;
      const _p$4 = _M0FP214layooo_2dlyers3qif12json__escape(cat.name);
      out.val = `${out.val}${_p$4}`;
      const _p$5 = ",\"description\":";
      out.val = `${out.val}${_p$5}`;
      const _p$6 = _M0FP214layooo_2dlyers3qif12json__escape(cat.description);
      out.val = `${out.val}${_p$6}`;
      const _p$7 = ",\"tax_related\":";
      out.val = `${out.val}${_p$7}`;
      const _p$8 = cat.tax_related ? "true" : "false";
      out.val = `${out.val}${_p$8}`;
      const _p$9 = ",\"is_income\":";
      out.val = `${out.val}${_p$9}`;
      const _p$10 = cat.is_income ? "true" : "false";
      out.val = `${out.val}${_p$10}`;
      const _p$11 = ",\"is_expense\":";
      out.val = `${out.val}${_p$11}`;
      const _p$12 = cat.is_expense ? "true" : "false";
      out.val = `${out.val}${_p$12}`;
      const _p$13 = ",\"budget_amount\":";
      out.val = `${out.val}${_p$13}`;
      const _p$14 = _M0FP214layooo_2dlyers3qif16json__opt__money(cat.budget_amount);
      out.val = `${out.val}${_p$14}`;
      _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$3 = "],\"transactions\":[";
  out.val = `${out.val}${_p$3}`;
  const _bind$7 = doc.transactions;
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < _bind$8) {
      const tx = _bind$9[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      const _p$4 = "{\"section\":";
      out.val = `${out.val}${_p$4}`;
      const _p$5 = _M0FP214layooo_2dlyers3qif12json__escape(_M0MP214layooo_2dlyers3qif11SectionType10to__header(tx.section));
      out.val = `${out.val}${_p$5}`;
      const _p$6 = ",\"account_name\":";
      out.val = `${out.val}${_p$6}`;
      const _p$7 = _M0FP214layooo_2dlyers3qif12json__escape(tx.account_name);
      out.val = `${out.val}${_p$7}`;
      const _p$8 = ",\"date\":";
      out.val = `${out.val}${_p$8}`;
      const _p$9 = _M0FP214layooo_2dlyers3qif15json__opt__date(tx.date);
      out.val = `${out.val}${_p$9}`;
      const _p$10 = ",\"amount\":";
      out.val = `${out.val}${_p$10}`;
      const _p$11 = _M0FP214layooo_2dlyers3qif16json__opt__money(tx.amount);
      out.val = `${out.val}${_p$11}`;
      const _p$12 = ",\"payee\":";
      out.val = `${out.val}${_p$12}`;
      const _p$13 = _M0FP214layooo_2dlyers3qif12json__escape(tx.payee);
      out.val = `${out.val}${_p$13}`;
      const _p$14 = ",\"memo\":";
      out.val = `${out.val}${_p$14}`;
      const _p$15 = _M0FP214layooo_2dlyers3qif12json__escape(tx.memo);
      out.val = `${out.val}${_p$15}`;
      const _p$16 = ",\"category\":";
      out.val = `${out.val}${_p$16}`;
      const _p$17 = _M0FP214layooo_2dlyers3qif12json__escape(tx.category);
      out.val = `${out.val}${_p$17}`;
      const _p$18 = ",\"number\":";
      out.val = `${out.val}${_p$18}`;
      const _p$19 = _M0FP214layooo_2dlyers3qif12json__escape(tx.number);
      out.val = `${out.val}${_p$19}`;
      const _p$20 = ",\"cleared\":";
      out.val = `${out.val}${_p$20}`;
      const _p$21 = _M0FP214layooo_2dlyers3qif12json__escape(_M0MP214layooo_2dlyers3qif13ClearedStatus13to__qif__code(tx.cleared));
      out.val = `${out.val}${_p$21}`;
      const _p$22 = ",\"splits\":[";
      out.val = `${out.val}${_p$22}`;
      const _bind$10 = tx.splits;
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$4 = 0;
      while (true) {
        const j = _tmp$4;
        if (j < _bind$11) {
          const sp = _bind$12[j];
          if (j > 0) {
            _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
          }
          const _p$23 = "{\"category\":";
          out.val = `${out.val}${_p$23}`;
          const _p$24 = _M0FP214layooo_2dlyers3qif12json__escape(sp.category);
          out.val = `${out.val}${_p$24}`;
          const _p$25 = ",\"memo\":";
          out.val = `${out.val}${_p$25}`;
          const _p$26 = _M0FP214layooo_2dlyers3qif12json__escape(sp.memo);
          out.val = `${out.val}${_p$26}`;
          const _p$27 = ",\"amount\":";
          out.val = `${out.val}${_p$27}`;
          const _p$28 = _M0FP214layooo_2dlyers3qif16json__opt__money(sp.amount);
          out.val = `${out.val}${_p$28}`;
          _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
          _tmp$4 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$23 = "]}";
      out.val = `${out.val}${_p$23}`;
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$4 = "]}";
  out.val = `${out.val}${_p$4}`;
  return out.val;
}
function _M0FP214layooo_2dlyers3qif16find__duplicates(doc) {
  const _bind = [];
  const groups = _M0MPB3Map3MapGsRP214layooo_2dlyers3qif14DuplicateGroupE(new _M0TPB9ArrayViewGUsRP214layooo_2dlyers3qif14DuplicateGroupEE(_bind, 0, 0), undefined);
  const order = new _M0TPB5ArrayGsE([], 0);
  const _bind$2 = doc.transactions;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const idx = _tmp;
    if (idx < _bind$3) {
      const tx = _bind$4[idx];
      const fp = _M0FP214layooo_2dlyers3qif24transaction__fingerprint(tx);
      const _bind$5 = _M0MPB3Map3getGsRP214layooo_2dlyers3qif14DuplicateGroupE(groups, fp);
      if (_bind$5 === undefined) {
        _M0MPB3Map3setGsRP214layooo_2dlyers3qif14DuplicateGroupE(groups, fp, new _M0TP214layooo_2dlyers3qif14DuplicateGroup(fp, new _M0TPB5ArrayGiE([idx], 1), new _M0TPB5ArrayGiE([tx.start_line], 1)));
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(order, fp);
      } else {
        const _Some = _bind$5;
        const _g = _Some;
        _M0MPC15array5Array4pushGiE(_g.indices, idx);
        _M0MPC15array5Array4pushGiE(_g.lines, tx.start_line);
      }
      _tmp = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const result = new _M0TPB5ArrayGRP214layooo_2dlyers3qif14DuplicateGroupE([], 0);
  const _bind$5 = order.len;
  const _bind$6 = order.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const fp = _bind$6[_];
      const _bind$7 = _M0MPB3Map3getGsRP214layooo_2dlyers3qif14DuplicateGroupE(groups, fp);
      if (_bind$7 === undefined) {
      } else {
        const _Some = _bind$7;
        const _g = _Some;
        if (_g.indices.len >= 2) {
          _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(result, _g);
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0FP214layooo_2dlyers3qif12add__to__cat(table, order, raw_cat, amt) {
  let key;
  const _bind = _M0MPC16string6String4trim(raw_cat, undefined);
  if ((_bind.end - _bind.start | 0) === 0) {
    key = "(Uncategorized)";
  } else {
    key = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw_cat, undefined));
  }
  const _bind$2 = _M0MPB3Map3getGsRP214layooo_2dlyers3qif8CatAccumE(table, key);
  let acc;
  if (_bind$2 === undefined) {
    const fresh = new _M0TP214layooo_2dlyers3qif8CatAccum(0, 0n, 0n);
    _M0MPB3Map3setGsRP214layooo_2dlyers3qif8CatAccumE(table, key, fresh);
    _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(order, key);
    acc = fresh;
  } else {
    const _Some = _bind$2;
    acc = _Some;
  }
  acc.count = acc.count + 1 | 0;
  if (BigInt.asIntN(64, amt.cents) >= BigInt.asIntN(64, 0n)) {
    acc.income = BigInt.asUintN(64, acc.income + amt.cents);
    return;
  } else {
    acc.expense = BigInt.asUintN(64, acc.expense + BigInt.asUintN(64, -amt.cents));
    return;
  }
}
function _M0FP214layooo_2dlyers3qif23summarize__by__category(doc) {
  const _bind = [];
  const table = _M0MPB3Map3MapGsRP214layooo_2dlyers3qif8CatAccumE(new _M0TPB9ArrayViewGUsRP214layooo_2dlyers3qif8CatAccumEE(_bind, 0, 0), undefined);
  const order = new _M0TPB5ArrayGsE([], 0);
  const _bind$2 = doc.transactions;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const tx = _bind$4[_];
      if (tx.splits.len > 0) {
        const _bind$5 = tx.splits;
        const _bind$6 = _bind$5.len;
        const _bind$7 = _bind$5.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$6) {
            const sp = _bind$7[_$2];
            const _bind$8 = sp.amount;
            if (_bind$8 === undefined) {
            } else {
              const _Some = _bind$8;
              const _m = _Some;
              _M0FP214layooo_2dlyers3qif12add__to__cat(table, order, sp.category, _m);
            }
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        const _bind$5 = tx.amount;
        if (_bind$5 === undefined) {
        } else {
          const _Some = _bind$5;
          const _m = _Some;
          _M0FP214layooo_2dlyers3qif12add__to__cat(table, order, tx.category, _m);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGRP214layooo_2dlyers3qif15CategorySummaryE([], 0);
  const _bind$5 = order.len;
  const _bind$6 = order.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const key = _bind$6[_];
      const _bind$7 = _M0MPB3Map3getGsRP214layooo_2dlyers3qif8CatAccumE(table, key);
      if (_bind$7 === undefined) {
      } else {
        const _Some = _bind$7;
        const _acc = _Some;
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3qif13AccountRecordE(out, new _M0TP214layooo_2dlyers3qif15CategorySummary(key, _acc.count, _M0MP214layooo_2dlyers3qif5Money11from__cents(_acc.income), _M0MP214layooo_2dlyers3qif5Money11from__cents(_acc.expense), _M0MP214layooo_2dlyers3qif5Money11from__cents(BigInt.asUintN(64, _acc.income - _acc.expense))));
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP414layooo_2dlyers3qif3cmd3web12json__escape(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  return buf.val;
}
function _M0FP414layooo_2dlyers3qif3cmd3web4pad2(n) {
  return n < 10 ? `0${_M0MPC13int3Int18to__string_2einner(n, 10)}` : _M0MPC13int3Int18to__string_2einner(n, 10);
}
function _M0FP414layooo_2dlyers3qif3cmd3web12qif__convert(input, format, dedup, sort) {
  const res = _M0FP214layooo_2dlyers3qif20parse__and__validate(input, undefined);
  let doc = res.document;
  if (dedup) {
    doc = _M0FP214layooo_2dlyers3qif11deduplicate(doc);
  }
  if (sort) {
    doc = new _M0TP214layooo_2dlyers3qif11QifDocument(doc.accounts, doc.categories, _M0FP214layooo_2dlyers3qif14sort__by__date(doc.transactions));
  }
  const _bind = _M0MPC16string6String9to__lower(format);
  switch (_bind) {
    case "json": {
      return _M0FP214layooo_2dlyers3qif8to__json(doc);
    }
    case "csv": {
      return _M0FP214layooo_2dlyers3qif7to__csv(doc);
    }
    case "beancount": {
      return _M0FP214layooo_2dlyers3qif21to__beancount_2einner(doc, "Assets:Bank:Checking", "USD");
    }
    case "ledger": {
      return _M0FP214layooo_2dlyers3qif18to__ledger_2einner(doc, "Assets:Bank:Checking", "$");
    }
    case "qif": {
      return _M0FP214layooo_2dlyers3qif11format__qif(doc);
    }
    default: {
      return `Error: unsupported format '${format}'`;
    }
  }
}
function _M0FP414layooo_2dlyers3qif3cmd3web19qif__validate__json(input) {
  const res = _M0FP214layooo_2dlyers3qif20parse__and__validate(input, undefined);
  const doc = res.document;
  const st = _M0MP214layooo_2dlyers3qif11QifDocument5stats(doc);
  const dups = _M0FP214layooo_2dlyers3qif16find__duplicates(doc);
  const transfers = _M0FP214layooo_2dlyers3qif15find__transfers(doc);
  const months = _M0FP214layooo_2dlyers3qif20summarize__by__month(doc);
  const cats = _M0FP214layooo_2dlyers3qif23summarize__by__category(doc);
  let err_count = 0;
  let warn_count = 0;
  const _bind = res.diagnostics;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const d = _bind$3[_];
      const _bind$4 = d.severity;
      if (_bind$4 === 0) {
        err_count = err_count + 1 | 0;
      } else {
        warn_count = warn_count + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"ok\":";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = err_count === 0 ? "true" : "false";
  buf.val = `${buf.val}${_p$2}`;
  const _p$3 = ",\"error_count\":";
  buf.val = `${buf.val}${_p$3}`;
  const _p$4 = _M0MPC13int3Int18to__string_2einner(err_count, 10);
  buf.val = `${buf.val}${_p$4}`;
  const _p$5 = ",\"warning_count\":";
  buf.val = `${buf.val}${_p$5}`;
  const _p$6 = _M0MPC13int3Int18to__string_2einner(warn_count, 10);
  buf.val = `${buf.val}${_p$6}`;
  const _p$7 = ",\"issues\":[";
  buf.val = `${buf.val}${_p$7}`;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < res.diagnostics.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      const _bind$4 = res.diagnostics;
      if (i < 0 || i >= _bind$4.len) {
        $panic();
      }
      const d = _bind$4.buf[i];
      const _bind$5 = d.severity;
      let sev;
      if (_bind$5 === 0) {
        sev = "error";
      } else {
        sev = "warning";
      }
      const _p$8 = "{\"severity\":";
      buf.val = `${buf.val}${_p$8}`;
      const _p$9 = _M0FP414layooo_2dlyers3qif3cmd3web12json__escape(sev);
      buf.val = `${buf.val}${_p$9}`;
      const _p$10 = ",\"code\":";
      buf.val = `${buf.val}${_p$10}`;
      const _p$11 = _M0FP414layooo_2dlyers3qif3cmd3web12json__escape(d.code);
      buf.val = `${buf.val}${_p$11}`;
      const _p$12 = ",\"line\":";
      buf.val = `${buf.val}${_p$12}`;
      const _p$13 = _M0MPC13int3Int18to__string_2einner(d.line, 10);
      buf.val = `${buf.val}${_p$13}`;
      const _p$14 = ",\"message\":";
      buf.val = `${buf.val}${_p$14}`;
      const _p$15 = _M0FP414layooo_2dlyers3qif3cmd3web12json__escape(d.message);
      buf.val = `${buf.val}${_p$15}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
  const _p$8 = ",\"stats\":{\"accounts\":";
  buf.val = `${buf.val}${_p$8}`;
  const _p$9 = _M0MPC13int3Int18to__string_2einner(st.account_count, 10);
  buf.val = `${buf.val}${_p$9}`;
  const _p$10 = ",\"categories\":";
  buf.val = `${buf.val}${_p$10}`;
  const _p$11 = _M0MPC13int3Int18to__string_2einner(st.category_count, 10);
  buf.val = `${buf.val}${_p$11}`;
  const _p$12 = ",\"transactions\":";
  buf.val = `${buf.val}${_p$12}`;
  const _p$13 = _M0MPC13int3Int18to__string_2einner(st.transaction_count, 10);
  buf.val = `${buf.val}${_p$13}`;
  const _p$14 = ",\"split_transactions\":";
  buf.val = `${buf.val}${_p$14}`;
  const _p$15 = _M0MPC13int3Int18to__string_2einner(st.split_transaction_count, 10);
  buf.val = `${buf.val}${_p$15}`;
  const _p$16 = ",\"total_income\":";
  buf.val = `${buf.val}${_p$16}`;
  const _p$17 = _M0FP414layooo_2dlyers3qif3cmd3web12json__escape(_M0MP214layooo_2dlyers3qif5Money6format(st.total_income));
  buf.val = `${buf.val}${_p$17}`;
  const _p$18 = ",\"total_expense\":";
  buf.val = `${buf.val}${_p$18}`;
  const _p$19 = _M0FP414layooo_2dlyers3qif3cmd3web12json__escape(_M0MP214layooo_2dlyers3qif5Money6format(st.total_expense));
  buf.val = `${buf.val}${_p$19}`;
  const _p$20 = ",\"net_total\":";
  buf.val = `${buf.val}${_p$20}`;
  const _p$21 = _M0FP414layooo_2dlyers3qif3cmd3web12json__escape(_M0MP214layooo_2dlyers3qif5Money6format(st.net_total));
  buf.val = `${buf.val}${_p$21}`;
  const _p$22 = ",\"duplicate_groups\":";
  buf.val = `${buf.val}${_p$22}`;
  const _p$23 = _M0MPC13int3Int18to__string_2einner(dups.len, 10);
  buf.val = `${buf.val}${_p$23}`;
  const _p$24 = ",\"transfers\":";
  buf.val = `${buf.val}${_p$24}`;
  const _p$25 = _M0MPC13int3Int18to__string_2einner(transfers.len, 10);
  buf.val = `${buf.val}${_p$25}`;
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
  const _p$26 = ",\"monthly\":[";
  buf.val = `${buf.val}${_p$26}`;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < months.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      if (i < 0 || i >= months.len) {
        $panic();
      }
      const m = months.buf[i];
      const _p$27 = "{\"month\":";
      buf.val = `${buf.val}${_p$27}`;
      const _p$28 = _M0FP414layooo_2dlyers3qif3cmd3web12json__escape(`${_M0MPC13int3Int18to__string_2einner(m.year, 10)}-${_M0FP414layooo_2dlyers3qif3cmd3web4pad2(m.month)}`);
      buf.val = `${buf.val}${_p$28}`;
      const _p$29 = ",\"count\":";
      buf.val = `${buf.val}${_p$29}`;
      const _p$30 = _M0MPC13int3Int18to__string_2einner(m.count, 10);
      buf.val = `${buf.val}${_p$30}`;
      const _p$31 = ",\"income\":";
      buf.val = `${buf.val}${_p$31}`;
      const _p$32 = _M0FP414layooo_2dlyers3qif3cmd3web12json__escape(_M0MP214layooo_2dlyers3qif5Money6format(m.income));
      buf.val = `${buf.val}${_p$32}`;
      const _p$33 = ",\"expense\":";
      buf.val = `${buf.val}${_p$33}`;
      const _p$34 = _M0FP414layooo_2dlyers3qif3cmd3web12json__escape(_M0MP214layooo_2dlyers3qif5Money6format(m.expense));
      buf.val = `${buf.val}${_p$34}`;
      const _p$35 = ",\"net\":";
      buf.val = `${buf.val}${_p$35}`;
      const _p$36 = _M0FP414layooo_2dlyers3qif3cmd3web12json__escape(_M0MP214layooo_2dlyers3qif5Money6format(m.net));
      buf.val = `${buf.val}${_p$36}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
  const _p$27 = ",\"categories\":[";
  buf.val = `${buf.val}${_p$27}`;
  let _tmp$4 = 0;
  while (true) {
    const i = _tmp$4;
    if (i < cats.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      if (i < 0 || i >= cats.len) {
        $panic();
      }
      const c = cats.buf[i];
      const _p$28 = "{\"category\":";
      buf.val = `${buf.val}${_p$28}`;
      const _p$29 = _M0FP414layooo_2dlyers3qif3cmd3web12json__escape(c.category);
      buf.val = `${buf.val}${_p$29}`;
      const _p$30 = ",\"count\":";
      buf.val = `${buf.val}${_p$30}`;
      const _p$31 = _M0MPC13int3Int18to__string_2einner(c.count, 10);
      buf.val = `${buf.val}${_p$31}`;
      const _p$32 = ",\"income\":";
      buf.val = `${buf.val}${_p$32}`;
      const _p$33 = _M0FP414layooo_2dlyers3qif3cmd3web12json__escape(_M0MP214layooo_2dlyers3qif5Money6format(c.income));
      buf.val = `${buf.val}${_p$33}`;
      const _p$34 = ",\"expense\":";
      buf.val = `${buf.val}${_p$34}`;
      const _p$35 = _M0FP414layooo_2dlyers3qif3cmd3web12json__escape(_M0MP214layooo_2dlyers3qif5Money6format(c.expense));
      buf.val = `${buf.val}${_p$35}`;
      const _p$36 = ",\"net\":";
      buf.val = `${buf.val}${_p$36}`;
      const _p$37 = _M0FP414layooo_2dlyers3qif3cmd3web12json__escape(_M0MP214layooo_2dlyers3qif5Money6format(c.net));
      buf.val = `${buf.val}${_p$37}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
      _tmp$4 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$28 = "]}";
  buf.val = `${buf.val}${_p$28}`;
  return buf.val;
}
export { _M0FP414layooo_2dlyers3qif3cmd3web12qif__convert as qif_convert, _M0FP414layooo_2dlyers3qif3cmd3web19qif__validate__json as qif_validate_json }
