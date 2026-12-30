//region block: polyfills
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
//endregion
var Rallybeaks = function (_) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  //endregion
  //region block: pre-declaration
  class Unit {
    toString() {
      return 'kotlin.Unit';
    }
  }
  class Exception extends Error {
    static new_kotlin_Exception_f32mds_k$() {
      var $this = createExternalThis(this, Error, [null]);
      setPropertiesToThrowableInstance($this);
      init_kotlin_Exception($this);
      return $this;
    }
    static new_kotlin_Exception_hsqbop_k$(message) {
      var $this = createExternalThis(this, Error, [message]);
      setPropertiesToThrowableInstance($this, message);
      init_kotlin_Exception($this);
      return $this;
    }
  }
  class RuntimeException extends Exception {
    static new_kotlin_RuntimeException_29f9zq_k$() {
      var $this = this.new_kotlin_Exception_f32mds_k$();
      init_kotlin_RuntimeException($this);
      return $this;
    }
    static new_kotlin_RuntimeException_xu1s8h_k$(message) {
      var $this = this.new_kotlin_Exception_hsqbop_k$(message);
      init_kotlin_RuntimeException($this);
      return $this;
    }
  }
  class IllegalStateException extends RuntimeException {
    static new_kotlin_IllegalStateException_1wtnp1_k$() {
      var $this = this.new_kotlin_RuntimeException_29f9zq_k$();
      init_kotlin_IllegalStateException($this);
      return $this;
    }
    static new_kotlin_IllegalStateException_w47ei6_k$(message) {
      var $this = this.new_kotlin_RuntimeException_xu1s8h_k$(message);
      init_kotlin_IllegalStateException($this);
      return $this;
    }
  }
  class IllegalArgumentException extends RuntimeException {
    static new_kotlin_IllegalArgumentException_pv5o3f_k$() {
      var $this = this.new_kotlin_RuntimeException_29f9zq_k$();
      init_kotlin_IllegalArgumentException($this);
      return $this;
    }
    static new_kotlin_IllegalArgumentException_sfqr8_k$(message) {
      var $this = this.new_kotlin_RuntimeException_xu1s8h_k$(message);
      init_kotlin_IllegalArgumentException($this);
      return $this;
    }
  }
  class NoSuchElementException extends RuntimeException {
    static new_kotlin_NoSuchElementException_wy3d4q_k$() {
      var $this = this.new_kotlin_RuntimeException_29f9zq_k$();
      init_kotlin_NoSuchElementException($this);
      return $this;
    }
    static new_kotlin_NoSuchElementException_eborbh_k$(message) {
      var $this = this.new_kotlin_RuntimeException_xu1s8h_k$(message);
      init_kotlin_NoSuchElementException($this);
      return $this;
    }
  }
  class Companion {
    constructor() {
      this.WAITING_1 = -10000;
      this.MISSED_1 = 10000;
    }
    award_svqd7f_k$(grade) {
      switch (grade) {
        case 3:
          return 150;
        case 2:
          return 100;
        case 1:
          return 60;
        default:
          return 0;
      }
    }
  }
  class Rally {
    constructor(duo) {
      this.duo = duo;
      this.duration = 30000;
      this.count = 25;
      this.window = 185;
      this.syncWindow = 80;
      this.sweet = 56;
      this.clean = 115;
      this.times_1 = new Int32Array(this.count);
      this.targets_1 = new Int32Array(this.count);
      var tmp = this;
      var tmp_0 = 0;
      var tmp_1 = this.count;
      var tmp_2 = new Int32Array(tmp_1);
      while (tmp_0 < tmp_1) {
        tmp_2[tmp_0] = -10000;
        tmp_0 = tmp_0 + 1 | 0;
      }
      tmp.left_1 = tmp_2;
      var tmp_3 = this;
      var tmp_4 = 0;
      var tmp_5 = this.count;
      var tmp_6 = new Int32Array(tmp_5);
      while (tmp_4 < tmp_5) {
        tmp_6[tmp_4] = -10000;
        tmp_4 = tmp_4 + 1 | 0;
      }
      tmp_3.right_1 = tmp_6;
      this.earned_1 = new Int32Array(this.count);
      this.united_1 = booleanArray(this.count);
      this.turn = 0;
      this.clock = 0;
      this.score = 0;
      this.chain = 0;
      this.longest = 0;
      this.saves = 0;
      this.perfects = 0;
      this.syncs = 0;
      this.pairs = 0;
      // Inline function 'kotlin.intArrayOf' call
      var normal = new Int32Array([1370, 1250, 1120, 1010, 900]);
      // Inline function 'kotlin.intArrayOf' call
      var bonus = new Int32Array([1430, 1420, 1400, 1380, 1350]);
      var inductionVariable = 0;
      var last_0 = this.count;
      if (inductionVariable < last_0)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var section = i / 5 | 0;
          var end = (i % 5 | 0) === 4;
          var interval = end ? bonus[section] : normal[section];
          this.times_1[i] = this.due(i - 1 | 0) + interval | 0;
          this.targets_1[i] = end ? 3 : (i % 2 | 0) === 0 ? 1 : 2;
        }
         while (inductionVariable < last_0);
      // Inline function 'kotlin.check' call
      if (!((last(this.times_1) + this.window | 0) < this.duration)) {
        throw IllegalStateException.new_kotlin_IllegalStateException_w47ei6_k$('Check failed.');
      }
    }
    get_duo_18j71n_k$() {
      return this.duo;
    }
    get_duration_6a6kpp_k$() {
      return this.duration;
    }
    get_count_ipufhi_k$() {
      return this.count;
    }
    get_window_ldrw8p_k$() {
      return this.window;
    }
    get_syncWindow_gbxrzo_k$() {
      return this.syncWindow;
    }
    get_sweet_iyrwsn_k$() {
      return this.sweet;
    }
    get_clean_ips6cg_k$() {
      return this.clean;
    }
    get_turn_wov7ie_k$() {
      return this.turn;
    }
    get_clock_ipsdt1_k$() {
      return this.clock;
    }
    get_score_iyfcrt_k$() {
      return this.score;
    }
    get_chain_ippjmg_k$() {
      return this.chain;
    }
    get_longest_716p41_k$() {
      return this.longest;
    }
    get_saves_iye7ot_k$() {
      return this.saves;
    }
    get_perfects_oof48h_k$() {
      return this.perfects;
    }
    get_syncs_iytde7_k$() {
      return this.syncs;
    }
    get_pairs_iwqkkw_k$() {
      return this.pairs;
    }
    due(i) {
      return i < 0 ? 0 : i >= this.count ? this.duration : this.times_1[i];
    }
    target(i) {
      return (0 <= i ? i < this.count : false) ? this.targets_1[i] : 0;
    }
    opens(i) {
      return this.due(i - 1 | 0) + 265 | 0;
    }
    delta(i, wing) {
      if (!(0 <= i ? i < this.count : false) || (this.targets_1[i] & wing) === 0)
        return -10000;
      return wing === 1 ? this.left_1[i] : this.right_1[i];
    }
    grade(i, wing) {
      if (!(0 <= i ? i < this.count : false) || (this.targets_1[i] & wing) === 0)
        return 0;
      var offset = this.delta(i, wing);
      return offset === -10000 ? 0 : offset === 10000 ? -2 : offset < (-this.window | 0) ? -1 : abs(offset) <= this.sweet ? 3 : abs(offset) <= this.clean ? 2 : 1;
    }
    pointsAt(i) {
      return (0 <= i ? i < this.turn : false) ? this.earned_1[i] : 0;
    }
    syncedAt(i) {
      return (0 <= i ? i < this.turn : false) && this.united_1[i];
    }
    caughtAt(i) {
      return (0 <= i ? i < this.turn : false) && ((this.targets_1[i] & 1) === 0 || this.grade(i, 1) > 0) && ((this.targets_1[i] & 2) === 0 || this.grade(i, 2) > 0);
    }
    advance(ms) {
      this.clock = coerceIn(ms, this.clock, this.duration);
      while (this.turn < this.count) {
        var late = this.clock - this.times_1[this.turn] | 0;
        if (late < 0 || (late <= this.window && !ready(this, this.turn)))
          return Unit_instance;
        settle(this, this.turn);
        this.turn = this.turn + 1 | 0;
      }
    }
    press(wing, ms) {
      if (ms < this.clock || ms < 0 || ms > this.duration)
        return 0;
      this.advance(ms);
      var i = this.turn;
      if (i >= this.count || ms < this.opens(i))
        return 0;
      var target = this.targets_1[i];
      if (this.duo && !(wing === 1) && !(wing === 2))
        return 0;
      if (!this.duo && !(wing === 3))
        return 0;
      var mask = target & wing;
      var delta = ms - this.times_1[i] | 0;
      if (mask === 0)
        return 0;
      if ((mask & 1) > 0 && !(this.left_1[i] === -10000) || ((mask & 2) > 0 && !(this.right_1[i] === -10000)))
        return 0;
      if (!((mask & 1) === 0)) {
        this.left_1[i] = delta;
      }
      if (!((mask & 2) === 0)) {
        this.right_1[i] = delta;
      }
      var grade = this.grade(i, !((mask & 1) === 0) ? 1 : 2);
      this.advance(ms);
      return grade;
    }
    accuracy(wing) {
      if (!(1 <= wing ? wing <= 2 : false))
        return 0;
      var total = 0;
      var made = 0;
      var inductionVariable = 0;
      var last = this.turn;
      if (inductionVariable < last)
        $l$loop: do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if ((this.targets_1[i] & wing) === 0)
            continue $l$loop;
          total = total + 1 | 0;
          if (this.grade(i, wing) > 0) {
            made = made + 1 | 0;
          }
        }
         while (inductionVariable < last);
      return total === 0 ? 0 : (imul(made, 100) + (total / 2 | 0) | 0) / total | 0;
    }
  }
  class Standings {
    constructor(previous) {
      this.rounds = (0 <= previous ? previous <= 9999 : false) ? previous : 0;
      this.capacity = 5;
      this.tickets_1 = new Int32Array(this.capacity);
      this.scores_1 = new Int32Array(this.capacity);
      this.syncs_1 = new Int32Array(this.capacity);
    }
    get_rounds_j3z7vy_k$() {
      return this.rounds;
    }
    get_capacity_wxbgcd_k$() {
      return this.capacity;
    }
    ticketAt(i) {
      return (0 <= i ? i <= (this.tickets_1.length - 1 | 0) : false) ? this.tickets_1[i] : 0;
    }
    scoreAt(i) {
      return (0 <= i ? i <= (this.scores_1.length - 1 | 0) : false) ? this.scores_1[i] : 0;
    }
    syncsAt(i) {
      return (0 <= i ? i <= (this.syncs_1.length - 1 | 0) : false) ? this.syncs_1[i] : 0;
    }
    place(ticket) {
      if (ticket <= 0)
        return 0;
      var inductionVariable = 0;
      var last = this.tickets_1.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (this.tickets_1[i] === ticket)
            return i + 1 | 0;
        }
         while (inductionVariable <= last);
      return 0;
    }
    restore(ticket, score, count) {
      if (!(1 <= ticket ? ticket <= this.rounds : false) || !(10 <= score ? score <= 5000 : false) || !(0 <= count ? count <= 5 : false))
        return 0;
      if (!(this.place(ticket) === 0) || !((score % 10 | 0) === 0) || score < imul(count, 220) || score > (4500 + imul(count, 100) | 0))
        return 0;
      var inductionVariable = 0;
      var last = this.tickets_1.length - 1 | 0;
      if (inductionVariable <= last)
        $l$loop: do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!leads(this, i, ticket, score, count))
            continue $l$loop;
          var inductionVariable_0 = this.capacity - 1 | 0;
          var last_0 = i + 1 | 0;
          if (last_0 <= inductionVariable_0)
            do {
              var j = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + -1 | 0;
              this.tickets_1[j] = this.tickets_1[j - 1 | 0];
              this.scores_1[j] = this.scores_1[j - 1 | 0];
              this.syncs_1[j] = this.syncs_1[j - 1 | 0];
            }
             while (!(j === last_0));
          this.tickets_1[i] = ticket;
          this.scores_1[i] = score;
          this.syncs_1[i] = count;
          return i + 1 | 0;
        }
         while (inductionVariable <= last);
      return 0;
    }
    finish(score, count) {
      if (this.rounds >= 9999)
        return 0;
      this.rounds = this.rounds + 1 | 0;
      return this.restore(this.rounds, score, count);
    }
  }
  //endregion
  function last(_this__u8e3s4) {
    // Inline function 'kotlin.collections.isEmpty' call
    if (_this__u8e3s4.length === 0)
      throw NoSuchElementException.new_kotlin_NoSuchElementException_eborbh_k$('Array is empty.');
    return _this__u8e3s4[get_lastIndex(_this__u8e3s4)];
  }
  function get_lastIndex(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function booleanArray(size) {
    var tmp0 = 'BooleanArray';
    // Inline function 'withType' call
    var array = fillArrayVal(Array(size), false);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function fillArrayVal(array, initValue) {
    var inductionVariable = 0;
    var last = array.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = initValue;
      }
       while (!(i === last));
    return array;
  }
  function defineProp(obj, name, getter, setter, enumerable) {
    return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
  }
  function captureStack(instance, constructorFunction) {
    if (Error.captureStackTrace != null) {
      Error.captureStackTrace(instance, constructorFunction);
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      instance.stack = (new Error()).stack;
    }
  }
  function protoOf(constructor) {
    return constructor.prototype;
  }
  function createThis(ctor, box) {
    var self_0 = Object.create(ctor.prototype);
    boxApply(self_0, box);
    return self_0;
  }
  function boxApply(self_0, box) {
    if (box !== VOID) {
      Object.assign(self_0, box);
    }
  }
  function createExternalThis(ctor, superExternalCtor, parameters, box) {
    var tmp;
    if (box === VOID) {
      tmp = ctor;
    } else {
      var newCtor = class extends ctor {}
      Object.assign(newCtor.prototype, box);
      newCtor.constructor = ctor;
      tmp = newCtor;
    }
    var selfCtor = tmp;
    return Reflect.construct(superExternalCtor, parameters, selfCtor);
  }
  function isUndefined(value) {
    return value === VOID;
  }
  function setPropertiesToThrowableInstance(this_, message, cause) {
    this_.name = Object.getPrototypeOf(this_).constructor.name;
    if (message == null) {
      var tmp;
      if (isUndefined(message)) {
        var tmp1_elvis_lhs = cause == null ? null : cause.toString();
        tmp = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
      } else {
        tmp = VOID;
      }
      this_.message = tmp;
    }
  }
  function jsGenerateInterfaceSymbol() {
    return generateInterfaceSymbolById();
  }
  function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
    var undef = VOID;
    return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor};
  }
  function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'class';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    if (!(parent == null)) {
      ctor.prototype = Object.create(parent.prototype);
      ctor.prototype.constructor = ctor;
    }
    var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
    ctor.$metadata$ = metadata;
    var prototype = ctor.prototype;
    if (!(interfaces == null)) {
      var inductionVariable = 0;
      var last = interfaces.length;
      while (inductionVariable < last) {
        var i = interfaces[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        Object.assign(prototype, i.prototype);
        prototype[i.Symbol] = true;
      }
    }
    if (kind === 'interface') {
      ctor.Symbol = Symbol();
    }
  }
  function generateInterfaceSymbolById() {
    return '#__interface_' + generateInterfaceId();
  }
  function generateInterfaceId() {
    if (globalInterfaceId === VOID) {
      globalInterfaceId = 0;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    globalInterfaceId = globalInterfaceId + 1 | 0;
    return globalInterfaceId;
  }
  var globalInterfaceId;
  function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'object';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
    initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function get_VOID() {
    _init_properties_void_kt__3zg9as();
    return VOID;
  }
  var VOID;
  var properties_initialized_void_kt_e4ret2;
  function _init_properties_void_kt__3zg9as() {
    if (!properties_initialized_void_kt_e4ret2) {
      properties_initialized_void_kt_e4ret2 = true;
      VOID = void 0;
    }
  }
  var Unit_instance;
  function Unit_getInstance() {
    return Unit_instance;
  }
  function init_kotlin_IllegalStateException(_this__u8e3s4) {
    captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_3);
  }
  function init_kotlin_IllegalArgumentException(_this__u8e3s4) {
    captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_3);
  }
  function init_kotlin_RuntimeException(_this__u8e3s4) {
    captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_2);
  }
  function init_kotlin_Exception(_this__u8e3s4) {
    captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_1);
  }
  function init_kotlin_NoSuchElementException(_this__u8e3s4) {
    captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_3);
  }
  function abs(n) {
    return n < 0 ? -n | 0 : n;
  }
  function settle($this, i) {
    var target = $this.targets_1[i];
    if (!((target & 1) === 0) && $this.left_1[i] === -10000) {
      $this.left_1[i] = 10000;
    }
    if (!((target & 2) === 0) && $this.right_1[i] === -10000) {
      $this.right_1[i] = 10000;
    }
    var a = $this.grade(i, 1);
    var b = $this.grade(i, 2);
    var both = target === 3;
    var tmp;
    if (both) {
      tmp = (a > 0 && b > 0);
    } else {
      // Inline function 'kotlin.math.max' call
      tmp = Math.max(a, b) > 0;
    }
    var caught = tmp;
    if (caught) {
      $this.saves = $this.saves + 1 | 0;
      $this.chain = $this.chain + 1 | 0;
      var tmp_0 = $this;
      var tmp0 = $this.longest;
      // Inline function 'kotlin.math.max' call
      var b_0 = $this.chain;
      tmp_0.longest = Math.max(tmp0, b_0);
      var tmp_1;
      if (both) {
        // Inline function 'kotlin.math.min' call
        tmp_1 = Math.min(a, b);
      } else {
        // Inline function 'kotlin.math.max' call
        tmp_1 = Math.max(a, b);
      }
      if (tmp_1 === 3) {
        $this.perfects = $this.perfects + 1 | 0;
      }
      if (both) {
        $this.pairs = $this.pairs + 1 | 0;
        $this.united_1[i] = $this.duo ? abs($this.left_1[i] - $this.right_1[i] | 0) <= $this.syncWindow : a === 3;
        if ($this.united_1[i]) {
          $this.syncs = $this.syncs + 1 | 0;
        }
      }
    } else {
      $this.chain = 0;
    }
    $this.earned_1[i] = (Companion_instance.award_svqd7f_k$(a) + Companion_instance.award_svqd7f_k$(b) | 0) + ($this.united_1[i] ? 100 : 0) | 0;
    $this.score = $this.score + $this.earned_1[i] | 0;
  }
  function ready($this, i) {
    return (($this.targets_1[i] & 1) === 0 || !($this.left_1[i] === -10000)) && (($this.targets_1[i] & 2) === 0 || !($this.right_1[i] === -10000));
  }
  var Companion_instance;
  function Companion_getInstance() {
    return Companion_instance;
  }
  function leads($this, i, ticket, score, count) {
    if (!(score === $this.scores_1[i]))
      return score > $this.scores_1[i];
    if (!(count === $this.syncs_1[i]))
      return count > $this.syncs_1[i];
    return ticket < $this.tickets_1[i];
  }
  //region block: post-declaration
  initMetadataForObject(Unit, 'Unit');
  initMetadataForClass(Exception, 'Exception', Exception.new_kotlin_Exception_f32mds_k$);
  initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException.new_kotlin_RuntimeException_29f9zq_k$);
  initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException.new_kotlin_IllegalStateException_1wtnp1_k$);
  initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException.new_kotlin_IllegalArgumentException_pv5o3f_k$);
  initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException.new_kotlin_NoSuchElementException_wy3d4q_k$);
  initMetadataForCompanion(Companion);
  initMetadataForClass(Rally, 'Rally');
  initMetadataForClass(Standings, 'Standings');
  //endregion
  //region block: init
  Unit_instance = new Unit();
  Companion_instance = new Companion();
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    _.Rally = Rally;
    _.Standings = Standings;
  }
  $jsExportAll$(_);
  //endregion
  return _;
}(typeof Rallybeaks === 'undefined' ? {} : Rallybeaks);
