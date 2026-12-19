(function(factory) {
  typeof define === "function" && define.amd ? define(factory) : factory();
})((function() {
  "use strict";
  const DEV = false;
  var is_array = Array.isArray;
  var index_of = Array.prototype.indexOf;
  var includes = Array.prototype.includes;
  var array_from = Array.from;
  var object_keys = Object.keys;
  var define_property = Object.defineProperty;
  var get_descriptor = Object.getOwnPropertyDescriptor;
  var get_descriptors = Object.getOwnPropertyDescriptors;
  var object_prototype = Object.prototype;
  var array_prototype = Array.prototype;
  var get_prototype_of = Object.getPrototypeOf;
  var is_extensible = Object.isExtensible;
  const noop = () => {
  };
  function run_all(arr) {
    for (var i = 0; i < arr.length; i++) {
      arr[i]();
    }
  }
  function deferred() {
    var resolve;
    var reject;
    var promise = new Promise((res, rej) => {
      resolve = res;
      reject = rej;
    });
    return { promise, resolve, reject };
  }
  const DERIVED = 1 << 1;
  const EFFECT = 1 << 2;
  const RENDER_EFFECT = 1 << 3;
  const MANAGED_EFFECT = 1 << 24;
  const BLOCK_EFFECT = 1 << 4;
  const BRANCH_EFFECT = 1 << 5;
  const ROOT_EFFECT = 1 << 6;
  const BOUNDARY_EFFECT = 1 << 7;
  const PAUSED = 1 << 8;
  const CONNECTED = 1 << 9;
  const CLEAN = 1 << 10;
  const DIRTY = 1 << 11;
  const MAYBE_DIRTY = 1 << 12;
  const INERT = 1 << 13;
  const DESTROYED = 1 << 14;
  const REACTION_RAN = 1 << 15;
  const DESTROYING = 1 << 25;
  const EFFECT_TRANSPARENT = 1 << 16;
  const EAGER_EFFECT = 1 << 17;
  const HEAD_EFFECT = 1 << 18;
  const EFFECT_PRESERVED = 1 << 19;
  const USER_EFFECT = 1 << 20;
  const EFFECT_OFFSCREEN = 1 << 25;
  const REACTION_IS_UPDATING = 1 << 21;
  const ASYNC = 1 << 22;
  const ERROR_VALUE = 1 << 23;
  const HAS_ABORT_CONTROLLER = 1 << 27;
  const ASSIGNED = 1 << 26;
  const STATE_SYMBOL = /* @__PURE__ */ Symbol("$state");
  const COMPONENT_SYMBOL = /* @__PURE__ */ Symbol("component");
  const LEGACY_PROPS = /* @__PURE__ */ Symbol("legacy props");
  const ATTRIBUTES_CACHE = /* @__PURE__ */ Symbol("attributes");
  const CLASS_CACHE = /* @__PURE__ */ Symbol("class");
  const STYLE_CACHE = /* @__PURE__ */ Symbol("style");
  const TEXT_CACHE = /* @__PURE__ */ Symbol("text");
  const FORM_RESET_HANDLER = /* @__PURE__ */ Symbol("form reset");
  const HMR_ANCHOR = /* @__PURE__ */ Symbol("hmr anchor");
  const IS_XHTML = (
    // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
    !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
  );
  const TEXT_NODE = 3;
  const COMMENT_NODE = 8;
  function equals(value) {
    return value === this.v;
  }
  function safe_not_equal(a, b) {
    return a != a ? b == b : a !== b || a !== null && typeof a === "object" || typeof a === "function";
  }
  function safe_equals(value) {
    return !safe_not_equal(value, this.v);
  }
  function lifecycle_outside_component(name) {
    {
      throw new Error(`https://svelte.dev/e/lifecycle_outside_component`);
    }
  }
  function effect_in_teardown(rune) {
    {
      throw new Error(`https://svelte.dev/e/effect_in_teardown`);
    }
  }
  function effect_in_unowned_derived() {
    {
      throw new Error(`https://svelte.dev/e/effect_in_unowned_derived`);
    }
  }
  function effect_orphan(rune) {
    {
      throw new Error(`https://svelte.dev/e/effect_orphan`);
    }
  }
  function effect_update_depth_exceeded() {
    {
      throw new Error(`https://svelte.dev/e/effect_update_depth_exceeded`);
    }
  }
  function hydration_failed() {
    {
      throw new Error(`https://svelte.dev/e/hydration_failed`);
    }
  }
  function invalid_bundler_config() {
    {
      throw new Error(`https://svelte.dev/e/invalid_bundler_config`);
    }
  }
  function state_descriptors_fixed() {
    {
      throw new Error(`https://svelte.dev/e/state_descriptors_fixed`);
    }
  }
  function state_prototype_fixed() {
    {
      throw new Error(`https://svelte.dev/e/state_prototype_fixed`);
    }
  }
  function state_unsafe_mutation() {
    {
      throw new Error(`https://svelte.dev/e/state_unsafe_mutation`);
    }
  }
  function svelte_boundary_reset_onerror() {
    {
      throw new Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`);
    }
  }
  function derived_inert() {
    {
      console.warn(`https://svelte.dev/e/derived_inert`);
    }
  }
  function hydration_mismatch(location2) {
    {
      console.warn(`https://svelte.dev/e/hydration_mismatch`);
    }
  }
  function select_multiple_invalid_value() {
    {
      console.warn(`https://svelte.dev/e/select_multiple_invalid_value`);
    }
  }
  function svelte_boundary_reset_noop() {
    {
      console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`);
    }
  }
  let async_mode_flag = false;
  let tracing_mode_flag = false;
  let custom_renderers_flag = false;
  const TEMPLATE_FRAGMENT = 1;
  const HYDRATION_START = "[";
  const HYDRATION_START_ELSE = "[!";
  const HYDRATION_START_FAILED = "[?";
  const HYDRATION_END = "]";
  const HYDRATION_ERROR = {};
  const UNINITIALIZED = /* @__PURE__ */ Symbol("uninitialized");
  const NAMESPACE_HTML = "http://www.w3.org/1999/xhtml";
  const NAMESPACE_SVG = "http://www.w3.org/2000/svg";
  const NAMESPACE_MATHML = "http://www.w3.org/1998/Math/MathML";
  const ATTACHMENT_KEY = "@attach";
  let micro_tasks = [];
  function run_micro_tasks() {
    var tasks = micro_tasks;
    micro_tasks = [];
    run_all(tasks);
  }
  function queue_micro_task(fn) {
    if (micro_tasks.length === 0 && !is_flushing_sync) {
      var tasks = micro_tasks;
      queueMicrotask(() => {
        if (tasks === micro_tasks) run_micro_tasks();
      });
    }
    micro_tasks.push(fn);
  }
  function flush_tasks() {
    while (micro_tasks.length > 0) {
      run_micro_tasks();
    }
  }
  let hydrating = false;
  function set_hydrating(value) {
    hydrating = value;
  }
  let hydrate_node;
  function set_hydrate_node(node) {
    if (node === null) {
      hydration_mismatch();
      throw HYDRATION_ERROR;
    }
    return hydrate_node = node;
  }
  function hydrate_next() {
    return set_hydrate_node(/* @__PURE__ */ get_next_sibling(hydrate_node));
  }
  function reset(node) {
    if (!hydrating) return;
    if (/* @__PURE__ */ get_next_sibling(hydrate_node) !== null) {
      hydration_mismatch();
      throw HYDRATION_ERROR;
    }
    hydrate_node = node;
  }
  function next(count = 1) {
    if (hydrating) {
      var i = count;
      var node = hydrate_node;
      while (i--) {
        node = /** @type {TemplateNode} */
        /* @__PURE__ */ get_next_sibling(node);
      }
      hydrate_node = node;
    }
  }
  function skip_nodes(remove = true) {
    var depth = 0;
    var node = hydrate_node;
    while (true) {
      if (node_type(node) === COMMENT_NODE) {
        var data = get_node_value(node) ?? "";
        if (data === HYDRATION_END) {
          if (depth === 0) return node;
          depth -= 1;
        } else if (data === HYDRATION_START || data === HYDRATION_START_ELSE || // "[?" followed by the serialized error, for failed boundaries
        data.startsWith(HYDRATION_START_FAILED) || // "[1", "[2", etc. for if blocks
        data[0] === "[" && !isNaN(Number(data.slice(1)))) {
          depth += 1;
        }
      }
      var next2 = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ get_next_sibling(node)
      );
      if (remove) remove_node(node);
      node = next2;
    }
  }
  function read_hydration_instruction(node) {
    if (!node || node_type(node) !== COMMENT_NODE) {
      hydration_mismatch();
      throw HYDRATION_ERROR;
    }
    return get_node_value(node) ?? "";
  }
  function batch_value(source2) {
    return (batch_values?.get(source2) ?? source2).v;
  }
  function observed_value(source2) {
    var entry = is_destroying_effect && source2.wv <= teardown_version ? teardown_context?.reverted_values.get(source2) : void 0;
    return (entry ?? batch_values?.get(source2) ?? source2).v;
  }
  function proxy(value) {
    if (typeof value !== "object" || value === null || STATE_SYMBOL in value || COMPONENT_SYMBOL in value) {
      return value;
    }
    const prototype = get_prototype_of(value);
    if (prototype !== object_prototype && prototype !== array_prototype) {
      return value;
    }
    var sources = /* @__PURE__ */ new Map();
    var is_proxied_array = is_array(value);
    var version = /* @__PURE__ */ state(0);
    var parent_version = update_version;
    var with_parent = (fn) => {
      if (update_version === parent_version) {
        return fn();
      }
      var reaction = active_reaction;
      var version2 = update_version;
      set_active_reaction(null);
      set_update_version(parent_version);
      var result = fn();
      set_active_reaction(reaction);
      set_update_version(version2);
      return result;
    };
    if (is_proxied_array) {
      sources.set("length", /* @__PURE__ */ state(
        /** @type {any[]} */
        value.length
      ));
    }
    var initial_source = (prop2, descriptor) => with_parent(() => {
      var value2 = descriptor?.writable ? descriptor.value : UNINITIALIZED;
      var s = /* @__PURE__ */ state(value2);
      try {
        s.v = proxy(value2);
      } catch {
      }
      return s;
    });
    return new Proxy(
      /** @type {any} */
      value,
      {
        defineProperty(_, prop2, descriptor) {
          if (!("value" in descriptor) || descriptor.configurable === false || descriptor.enumerable === false || descriptor.writable === false) {
            state_descriptors_fixed();
          }
          check_mutation(version);
          var s = sources.get(prop2);
          if (s === void 0) {
            with_parent(() => {
              var s2 = /* @__PURE__ */ state(descriptor.value);
              sources.set(prop2, s2);
              return s2;
            });
          } else {
            unchecked_set(s, descriptor.value, true);
          }
          return true;
        },
        deleteProperty(target, prop2) {
          check_mutation(version);
          var s = sources.get(prop2);
          if (s === void 0 && prop2 in target) {
            s = initial_source(prop2, get_descriptor(target, prop2));
            sources.set(prop2, s);
          }
          if (s !== void 0) {
            unchecked_set(s, UNINITIALIZED);
            unchecked_increment(version);
          }
          return true;
        },
        get(target, prop2, receiver) {
          if (prop2 === STATE_SYMBOL) {
            return value;
          }
          var s = sources.get(prop2);
          var exists = prop2 in target;
          if (s === void 0 && (!exists || get_descriptor(target, prop2)?.writable)) {
            s = with_parent(() => {
              var p = proxy(exists ? target[prop2] : UNINITIALIZED);
              var s2 = /* @__PURE__ */ state(p);
              return s2;
            });
            sources.set(prop2, s);
          }
          if (s !== void 0) {
            var v = get$1(s);
            return v === UNINITIALIZED ? void 0 : v;
          }
          return Reflect.get(target, prop2, receiver);
        },
        getOwnPropertyDescriptor(target, prop2) {
          this.has?.(target, prop2);
          var descriptor = Reflect.getOwnPropertyDescriptor(target, prop2);
          var s = sources.get(prop2);
          if (s !== void 0) {
            var value2 = get$1(s);
            if (value2 === UNINITIALIZED) {
              return void 0;
            }
            if (descriptor && "value" in descriptor) {
              descriptor.value = value2;
            } else {
              return {
                enumerable: true,
                configurable: true,
                value: value2,
                writable: true
              };
            }
          }
          return descriptor;
        },
        has(target, prop2) {
          if (prop2 === STATE_SYMBOL) {
            return true;
          }
          var s = sources.get(prop2);
          var has = s === void 0 && Reflect.has(target, prop2);
          if (s !== void 0 || (active_effect !== null || active_reaction !== null) && (!has || get_descriptor(target, prop2)?.writable)) {
            if (s === void 0) {
              s = with_parent(() => {
                var p = has ? proxy(target[prop2]) : UNINITIALIZED;
                var s2 = /* @__PURE__ */ state(p);
                return s2;
              });
              sources.set(prop2, s);
            }
            var value2 = get$1(s);
            return value2 !== UNINITIALIZED;
          }
          return has;
        },
        set(target, prop2, value2, receiver) {
          check_mutation(version);
          var s = sources.get(prop2);
          var has = prop2 in target;
          if (is_proxied_array && prop2 === "length") {
            for (var i = value2; i < batch_value(
              /** @type {Source<number>} */
              s
            ); i += 1) {
              var other_s = sources.get(i + "");
              if (other_s === void 0 && i in target) {
                other_s = initial_source(i + "", get_descriptor(target, i));
                sources.set(i + "", other_s);
              }
              if (other_s !== void 0) {
                unchecked_set(other_s, UNINITIALIZED);
              }
            }
          }
          var descriptor = get_descriptor(target, prop2);
          if (s === void 0) {
            if (!has || descriptor?.writable) {
              s = initial_source(prop2, descriptor);
              unchecked_set(s, proxy(value2));
              sources.set(prop2, s);
            }
          } else {
            has = batch_value(s) !== UNINITIALIZED;
            var p = with_parent(() => proxy(value2));
            unchecked_set(s, p);
          }
          if (descriptor?.set) {
            descriptor.set.call(receiver, value2);
          }
          if (!has) {
            if (is_proxied_array && typeof prop2 === "string") {
              var ls = (
                /** @type {Source<number>} */
                sources.get("length")
              );
              var n = Number(prop2);
              if (Number.isInteger(n) && n >= batch_value(ls)) {
                unchecked_set(ls, n + 1);
              }
            }
            unchecked_increment(version);
          }
          return true;
        },
        ownKeys(target) {
          get$1(version);
          var own_keys = Reflect.ownKeys(target).filter((key3) => {
            var source3 = sources.get(key3);
            return source3 === void 0 || observed_value(source3) !== UNINITIALIZED;
          });
          for (var [key2, source2] of sources) {
            if (observed_value(source2) !== UNINITIALIZED && !(key2 in target)) {
              own_keys.push(key2);
            }
          }
          return own_keys;
        },
        setPrototypeOf() {
          state_prototype_fixed();
        }
      }
    );
  }
  function get_proxied_value(value) {
    try {
      if (value !== null && typeof value === "object" && STATE_SYMBOL in value) {
        return value[STATE_SYMBOL];
      }
    } catch {
    }
    return value;
  }
  function is(a, b) {
    return Object.is(get_proxied_value(a), get_proxied_value(b));
  }
  let current_renderer = null;
  var $window;
  var $document;
  var first_child_getter = invalid_bundler_config;
  var next_sibling_getter = invalid_bundler_config;
  function init_operations() {
    if ($window !== void 0) {
      return;
    }
    $window = window;
    $document = document;
    var element_prototype = Element.prototype;
    var node_prototype = Node.prototype;
    var text_prototype = Text.prototype;
    first_child_getter = get_descriptor(node_prototype, "firstChild").get;
    next_sibling_getter = get_descriptor(node_prototype, "nextSibling").get;
    if (is_extensible(element_prototype)) {
      element_prototype[CLASS_CACHE] = void 0;
      element_prototype[ATTRIBUTES_CACHE] = null;
      element_prototype[STYLE_CACHE] = void 0;
      element_prototype.__e = void 0;
    }
    if (is_extensible(text_prototype)) {
      text_prototype[TEXT_CACHE] = void 0;
    }
  }
  function create_text(value) {
    return document.createTextNode(value);
  }
  function create_hydration_text() {
    return document.createTextNode("");
  }
  function create_anchor() {
    return document.createTextNode("");
  }
  // @__NO_SIDE_EFFECTS__
  function get_first_child(node) {
    return (
      /** @type {TemplateNode | null} */
      first_child_getter.call(node)
    );
  }
  // @__NO_SIDE_EFFECTS__
  function get_next_sibling(node) {
    return (
      /** @type {TemplateNode | null} */
      next_sibling_getter.call(node)
    );
  }
  function child(node, is_text) {
    if (!hydrating) {
      return /* @__PURE__ */ get_first_child(node);
    }
    var child2 = /* @__PURE__ */ get_first_child(hydrate_node);
    if (child2 === null) {
      child2 = /** @type {TemplateNode} */
      append_child(hydrate_node, create_hydration_text());
    } else if (is_text && node_type(child2) !== TEXT_NODE) {
      var text2 = create_hydration_text();
      insert_before(child2, text2);
      set_hydrate_node(text2);
      return text2;
    }
    if (is_text) {
      merge_text_nodes(
        /** @type {Text} */
        child2
      );
    }
    set_hydrate_node(child2);
    return child2;
  }
  function first_child(node, is_text = false) {
    if (!hydrating) {
      var first = /* @__PURE__ */ get_first_child(node);
      if (is_comment(first) && get_node_value(first) === "") return /* @__PURE__ */ get_next_sibling(first);
      return first;
    }
    if (is_text) {
      if (node_type(hydrate_node) !== TEXT_NODE) {
        var text2 = create_hydration_text();
        if (hydrate_node) insert_before(hydrate_node, text2);
        set_hydrate_node(text2);
        return text2;
      }
      merge_text_nodes(
        /** @type {Text} */
        hydrate_node
      );
    }
    return hydrate_node;
  }
  function only_child(node, is_text = false) {
    if (!hydrating) {
      return /* @__PURE__ */ get_first_child(node);
    }
    var first = child(node, is_text);
    reset(node);
    return first;
  }
  function sibling(node, count = 1, is_text = false) {
    let next_sibling = hydrating ? hydrate_node : node;
    var last_sibling;
    while (count--) {
      last_sibling = next_sibling;
      next_sibling = /** @type {TemplateNode} */
      /* @__PURE__ */ get_next_sibling(next_sibling);
    }
    if (!hydrating) {
      return next_sibling;
    }
    if (is_text) {
      if (node_type(next_sibling) !== TEXT_NODE) {
        var text2 = create_hydration_text();
        if (next_sibling === null) {
          if (last_sibling) insert_after(last_sibling, text2);
        } else {
          insert_before(next_sibling, text2);
        }
        set_hydrate_node(text2);
        return text2;
      }
      merge_text_nodes(
        /** @type {Text} */
        next_sibling
      );
    }
    set_hydrate_node(next_sibling);
    return next_sibling;
  }
  function clear_text_content(node) {
    node.textContent = "";
  }
  function should_defer_append() {
    if (eager_block_writes === null) return false;
    var flags2 = (
      /** @type {Effect} */
      active_effect.f
    );
    return (flags2 & REACTION_RAN) !== 0;
  }
  function create_element(tag, namespace, is2) {
    if (namespace == null || namespace === NAMESPACE_HTML) {
      return (
        /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
        is2 ? document.createElement(tag, { is: is2 }) : document.createElement(tag)
      );
    }
    return (
      /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
      is2 ? document.createElementNS(namespace, tag, { is: is2 }) : document.createElementNS(namespace, tag)
    );
  }
  function create_fragment() {
    return document.createDocumentFragment();
  }
  function create_comment(data = "") {
    return document.createComment(data);
  }
  function set_attribute$1(element, key2, value = "") {
    if (key2.startsWith("xlink:")) {
      element.setAttributeNS("http://www.w3.org/1999/xlink", key2, value);
      return;
    }
    return element.setAttribute(key2, value);
  }
  function merge_text_nodes(text2) {
    if (
      /** @type {string} */
      text2.nodeValue.length < 65536
    ) {
      return;
    }
    let next2 = text2.nextSibling;
    while (next2 !== null && node_type(next2) === TEXT_NODE) {
      next2.remove();
      text2.nodeValue += /** @type {string} */
      next2.nodeValue;
      next2 = text2.nextSibling;
    }
  }
  function is_comment(node) {
    return node instanceof Comment;
  }
  function node_type(node) {
    if (node == null) return void 0;
    return node.nodeType;
  }
  function node_name(node) {
    return node.nodeName;
  }
  function get_last_child(node) {
    return (
      /** @type {TemplateNode | null} */
      node.lastChild
    );
  }
  function get_parent_node(node) {
    return (
      /** @type {TemplateNode | null} */
      node.parentNode
    );
  }
  function append_child(parent, child2) {
    return parent.appendChild(child2);
  }
  function insert_before(ref_node, new_node) {
    ref_node.before(new_node);
  }
  function insert_after(ref_node, new_node) {
    ref_node.after(new_node);
  }
  function remove_node(node) {
    node.remove();
  }
  function remove_child(parent, child2) {
    return (
      /** @type {ChildNode} */
      parent.removeChild(child2)
    );
  }
  function set_node_value(node, value) {
    node.nodeValue = value;
  }
  function get_node_value(node) {
    return node.nodeValue;
  }
  function set_element_value(element, value) {
    element.value = value ?? "";
  }
  function set_element_checked(element, checked) {
    element.checked = checked;
  }
  function set_element_default_value(element, value) {
    const existing_value = element.value;
    element.defaultValue = value;
    element.value = existing_value;
  }
  function set_element_default_checked(element, checked) {
    const existing_value = element.checked;
    element.defaultChecked = checked;
    element.checked = existing_value;
  }
  function get_attribute(element, name) {
    return element.getAttribute(name);
  }
  function remove_attribute(element, name) {
    element.removeAttribute(name);
  }
  function has_attribute(element, name) {
    return element.hasAttribute(name);
  }
  function set_inner_html(element, value) {
    element.innerHTML = value;
  }
  function import_node(node, deep) {
    return document.importNode(node, deep);
  }
  function add_event_listener(target, type, handler, options) {
    target.addEventListener(type, handler, options);
  }
  function remove_event_listener(target, type, handler, options) {
    target.removeEventListener(type, handler, options);
  }
  function style_set_property(element, property, value, priority) {
    element.style.setProperty(property, value, priority);
  }
  function style_remove_property(element, property) {
    element.style.removeProperty(property);
  }
  function set_css_text(element, value) {
    element.style.cssText = value;
  }
  function class_list_toggle(element, name, force) {
    element.classList.toggle(name, force);
  }
  function handle_error(error) {
    var effect2 = active_effect;
    if (effect2 === null) {
      return error;
    }
    if ((effect2.f & REACTION_RAN) === 0 && (effect2.f & EFFECT) === 0) {
      throw error;
    }
    invoke_error_boundary(error, effect2);
  }
  function invoke_error_boundary(error, effect2) {
    if (error === HYDRATION_ERROR) {
      throw error;
    }
    if (effect2 !== null && (effect2.f & DESTROYED) !== 0) {
      return;
    }
    while (effect2 !== null) {
      if ((effect2.f & BOUNDARY_EFFECT) !== 0 && (effect2.f & (DESTROYED | DESTROYING)) === 0) {
        if ((effect2.f & REACTION_RAN) === 0) {
          throw error;
        }
        try {
          effect2.b.error(error);
          return;
        } catch (e) {
          error = e;
        }
      }
      effect2 = effect2.parent;
    }
    throw error;
  }
  const STATUS_MASK = -7169;
  function set_signal_status(signal, status) {
    signal.f = signal.f & STATUS_MASK | status;
  }
  function update_derived_status(derived2) {
    if ((derived2.f & CONNECTED) !== 0 || derived2.edges === null) {
      set_signal_status(derived2, CLEAN);
    } else {
      set_signal_status(derived2, MAYBE_DIRTY);
    }
  }
  let component_context = null;
  function set_component_context(context) {
    component_context = context;
  }
  function push(props, runes = false, fn) {
    component_context = {
      p: component_context,
      i: false,
      c: null,
      e: null,
      s: props,
      x: null,
      r: (
        /** @type {Effect} */
        active_effect
      ),
      l: null
    };
  }
  function pop(component2) {
    var context = (
      /** @type {ComponentContext} */
      component_context
    );
    var effects = context.e;
    if (effects !== null) {
      context.e = null;
      for (var fn of effects) {
        create_user_effect(fn);
      }
    }
    if (component2 !== void 0) {
      context.x = component2;
    }
    context.i = true;
    component_context = context.p;
    return mark_as_component(component2);
  }
  function mark_as_component(component2 = {}) {
    define_property(component2, COMPONENT_SYMBOL, { value: true });
    return component2;
  }
  function is_runes() {
    return true;
  }
  function flatten(blockers, sync, async, fn) {
    var deriveds = sync.map(derived);
    {
      fn(deriveds);
      return;
    }
  }
  function merge_target(batch) {
    while (batch.merged !== null) batch = batch.merged;
    return batch;
  }
  let first_batch = null;
  let last_batch = null;
  let current_batch = null;
  let processing_batch = null;
  let teardown_context = null;
  function set_teardown_context(context) {
    teardown_context = context;
  }
  function push_teardown_context(values) {
    var context = teardown_context = {
      reverted_values: new Map(teardown_context?.reverted_values),
      derived_cache: /* @__PURE__ */ new Map(),
      parent: teardown_context
    };
    for (const [source2, value] of values ?? []) context.reverted_values.set(source2, value);
    return context;
  }
  function teardown_write(source2) {
    for (var context = teardown_context; context !== null; context = context.parent) {
      context.reverted_values.delete(source2);
      context.derived_cache.clear();
    }
  }
  let batch_values = null;
  let view_cache = null;
  let view_batch = null;
  let last_scheduled_effect = null;
  var rebases = /* @__PURE__ */ new Set();
  const pending_boundaries = /* @__PURE__ */ new Set();
  let is_flushing_sync = false;
  let collected_effects = null;
  let legacy_updates = null;
  var flush_count = 0;
  var seen = null;
  var count_deps = 0;
  let uid = 1;
  let last_processed = null;
  class Batch {
    id = uid++;
    /** True as soon as `#process` was called */
    started = false;
    linked = true;
    /** @type {Batch | null} */
    prev = null;
    /** @type {Batch | null} */
    next = null;
    /** @type {Map<Effect, ReturnType<typeof deferred<any>>>} */
    async_deriveds = /* @__PURE__ */ new Map();
    /**
     * The current values (and their versions) of any sources that are updated in this batch,
     * including deriveds that were overridden via assignment — until it commits them (see `#commit`).
     * Its keys are those of `this.previous`, plus the sources this batch gave their first value. `e` says whether
     * the value is an error
     * @type {Map<Value, BatchValue>}
     */
    current = /* @__PURE__ */ new Map();
    /**
     * The values (and their versions) of any sources that are updated in this batch _before_ those updates took place.
     * For a derived, `assigned` says whether its value before was assigned, too (otherwise it was computed).
     * A source that this batch gave its first value (e.g. an async expression that resolved for the first time) has
     * no entry: there's no value from before it, so other views can't undo the write, and teardowns don't revert it.
     * @type {Map<Value, BatchValue>}
     */
    previous = /* @__PURE__ */ new Map();
    /**
     * Results of reactions that belong to this batch rather than to the real world:
     * deriveds evaluated in this batch's view of the world with values that are not the
     * latest ones, and block/async effects that ran while this batch was processed.
     * Effect records become global state when the batch commits (see `promote_record`)
     * @type {Map<Reaction, BatchRecord> | null}
     */
    records = null;
    /**
     * Earlier batches whose changes are part of this batch's view of the world, because
     * they intersect with it (this batch will be merged into them, see `#merge`)
     * @type {Batch[]}
     */
    folded = [];
    /**
     * When the batch is committed (and the DOM is updated), we need to remove old branches
     * and append new ones by calling the functions added inside (if/each/key/etc) blocks.
     * Each callback maps to the writes that apply in the teardowns it causes, if it was added
     * while block effects re-ran eagerly (see `eager_block_writes`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>}
     */
    #commit_callbacks = /* @__PURE__ */ new Map();
    /**
     * If a fork is discarded, we need to destroy any effects that are no longer needed
     * (see `#commit_callbacks`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>}
     */
    #discard_callbacks = /* @__PURE__ */ new Map();
    /**
     * Async effects that are currently in flight
     * @type {Map<Effect, number>}
     */
    #pending = /* @__PURE__ */ new Map();
    /**
     * Effects whose async work settled, waiting to be removed from `#pending`
     * when this batch starts processing (so another batch flushing first doesn't
     * treat this batch's boundary work as rendered before it flushes)
     * @type {Effect[]}
     */
    #decremented = [];
    /**
     * A deferred that resolves when the batch is committed, used with `settled()`
     * TODO replace with Promise.withResolvers once supported widely enough
     * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
     */
    #deferred = null;
    /**
     * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
     * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
     * was deferred because it has pending work (see `#defer_effects`)
     * @type {Map<Effect, number>}
     */
    #unprocessed = /* @__PURE__ */ new Map();
    /**
     * Effects that were scheduled in this batch but not yet 'resolved' into the
     * root effects that need to be flushed. Resolving — the upwards traversal that
     * marks the path to each effect on the shared effect tree (see #resolve) — is
     * deferred until the batch is processed, so that the markers are created and
     * consumed within a single traversal. Scheduling into other batches (which can
     * happen concurrently, e.g. while a batch is committed) can therefore never
     * observe (and be confused by) this batch's markers.
     * May contain duplicates — deduplication happens during resolving
     * @type {Effect[]}
     */
    #scheduled = [];
    /**
     * Branches that still exist, but will be destroyed when this batch
     * is committed — we skip over these during `#process`
     * @type {Set<Effect>}
     */
    #skipped_branches = /* @__PURE__ */ new Set();
    /**
     * Branches that this batch selected (see `unskip_effect`). A branch that is offscreen until
     * it is committed (see `EFFECT_OFFSCREEN`) only exists in the views of the batches that selected it
     * @type {Set<Effect>}
     */
    #unskipped_branches = /* @__PURE__ */ new Set();
    is_fork = false;
    /**
     * The batch that this one was merged into, if any (see `#merge`). Its async work that is still in flight
     * continues as part of that one
     * @type {Batch | null}
     */
    merged = null;
    /**
     * Batches whose runs this batch aborted. Merge into them before waiting for pending work.
     * Requests belong to this batch because a synchronous derived can abort outside traversal,
     * before an unrelated batch is processed (e.g. a fork being committed).
     * @type {Set<Batch>}
     */
    merge_requests = /* @__PURE__ */ new Set();
    #committed = false;
    #decrement_queued = false;
    constructor() {
      if (last_batch === null) {
        first_batch = last_batch = this;
      } else {
        last_batch.next = this;
        this.prev = last_batch;
      }
      last_batch = this;
    }
    #is_deferred() {
      return false;
    }
    /**
     * Whether `effect` is a branch that this batch skips, or that only exists offscreen for other batches
     * @param {Effect} effect
     */
    #skips(effect2) {
      return this.#skipped_branches.has(effect2) || (effect2.f & EFFECT_OFFSCREEN) !== 0 && !this.#unskipped_branches.has(effect2);
    }
    /**
     * Whether `effect` is inside a branch that this batch skips, i.e. doesn't exist in its view of the world
     * @param {Effect} effect
     */
    is_skipped(effect2) {
      for (var e = (
        /** @type {Effect | null} */
        effect2
      ); e !== null; e = e.parent) {
        if (this.#skips(e)) return true;
      }
      return false;
    }
    /**
     * Whether async work in `effect` holds up this batch — or, with `root`, the boundary whose content `root` is.
     * It doesn't if the effect is inside a branch that this batch skips (the branch is going to be destroyed),
     * or inside a boundary that is pending (which shows its pending snippet in the meantime).
     * Unlike a skipped branch, the content of a pending boundary does exist in the view of the batch: its
     * effects are still re-validated (see `#revalidate`), they just don't keep the batch from committing
     * @param {Effect} effect
     * @param {Effect | null} [root]
     */
    is_blocked_by(effect2, root2 = null) {
      return false;
    }
    /**
     * Whether `root` (a boundary's `#main_effect`) exists and has no blocking pending async work in this batch's view
     * @param {Effect} root
     */
    is_boundary_ready(root2) {
      return true;
    }
    /**
     * @param {Effect} effect
     */
    skip_effect(effect2) {
      this.#skipped_branches.add(effect2);
      this.#unskipped_branches.delete(effect2);
    }
    /**
     * @param {Effect} effect
     */
    unskip_effect(effect2) {
      if (this.#skipped_branches.delete(effect2) || !this.#unskipped_branches.has(effect2) && ((effect2.f & EFFECT_OFFSCREEN) !== 0 || this.folded.some((batch) => batch.#skipped_branches.has(effect2)))) {
        this.revalidate_branch(effect2);
      }
      this.#unskipped_branches.add(effect2);
    }
    /**
     * Like `unskip_effect`, for a branch that was just created offscreen while this batch is processed.
     * Its effects ran in this batch's view of the world when they were created, so there's nothing to re-validate
     * TODO can we skip revalidation in `unskip_effect` in more cases, by detecting whether things changed
     * inside a branch while it was skipped?
     * @param {Effect} effect
     */
    unskip_new_effect(effect2) {
      this.#unskipped_branches.add(effect2);
    }
    /**
     * @param {Effect} effect
     */
    revalidate_branch(effect2) {
      for (var e = effect2.first; e !== null; e = e.next) {
        var flags2 = e.f;
        if ((flags2 & (DESTROYED | INERT)) === 0 && !this.#skips(e)) {
          if ((flags2 & (BRANCH_EFFECT | ROOT_EFFECT | EAGER_EFFECT)) === 0 && e.fn !== null) {
            this.schedule(e, MAYBE_DIRTY);
          }
          this.revalidate_branch(e);
        }
      }
    }
    /**
     * Convert the effects that were scheduled in this batch into the root effects
     * that need to be traversed, marking the path to each effect (by clearing the
     * `CLEAN` flag on ancestor branches) so that the traversal can find them.
     * This happens right before traversal rather than at scheduling time, so that
     * the markers left on the (shared) effect tree are created and consumed within
     * a single traversal — scheduling into other batches can never observe them
     * @returns {Effect[]}
     */
    #resolve() {
      var roots = [];
      for (const effect2 of this.#scheduled) {
        if ((effect2.f & DESTROYED) !== 0 || (effect2.f & (DIRTY | MAYBE_DIRTY)) === 0) continue;
        var e = effect2;
        var covered = false;
        while (e.parent !== null) {
          e = e.parent;
          var flags2 = e.f;
          if ((flags2 & (ROOT_EFFECT | BRANCH_EFFECT)) !== 0) {
            if ((flags2 & CLEAN) === 0) {
              covered = true;
              break;
            }
            e.f ^= CLEAN;
          }
        }
        if (!covered) {
          roots.push(e);
        }
      }
      this.#scheduled = [];
      return roots;
    }
    #process() {
      var batch = this;
      while (batch !== null) {
        batch = batch.#process_step();
      }
    }
    /**
     * Processes this batch and returns the batch that needs to be processed next, if any
     * @returns {Batch | null}
     */
    #process_step() {
      current_batch = processing_batch = this;
      if (this.#decremented.length > 0) {
        for (const effect2 of this.#decremented) {
          var count = this.#pending.get(effect2) ?? 0;
          if (count <= 1) {
            this.#pending.delete(effect2);
          } else {
            this.#pending.set(effect2, count - 1);
          }
        }
        this.#decremented.length = 0;
      }
      teardown_context?.derived_cache.clear();
      this.started = true;
      last_processed = this.id;
      if (this.#unprocessed.size > 0) {
        for (const [e, status] of this.#unprocessed) this.#add(e, status);
        this.#unprocessed.clear();
      }
      this.activate();
      var effects = collected_effects = [];
      var render_effects = [];
      var updates = legacy_updates = [];
      while (this.#scheduled.length > 0) {
        if (flush_count++ > 1e3) {
          this.#unlink();
          infinite_loop_guard();
        }
        for (const root2 of this.#resolve()) {
          try {
            this.#traverse(root2, effects, render_effects);
          } catch (e) {
            reset_branch(root2, true);
            if (!this.#is_deferred()) this.discard();
            throw e;
          }
        }
        if (this.#scheduled.length > 0) {
          for (const effect2 of render_effects) this.#scheduled.push(effect2);
          for (const effect2 of effects) this.#scheduled.push(effect2);
          render_effects.length = 0;
          effects.length = 0;
        }
      }
      current_batch = null;
      if (updates.length > 0) {
        var batch = Batch.ensure();
        for (const e of updates) {
          if ((e.f & CLEAN) === 0) batch.schedule(e, MAYBE_DIRTY);
        }
      }
      collected_effects = null;
      legacy_updates = null;
      if (this.merge_requests.size > 0) {
        const sorted = Array.from(this.merge_requests, merge_target).filter((batch2) => batch2 !== this && batch2.linked && !batch2.is_fork).sort((a, b) => a.id - b.id);
        this.merge_requests.clear();
        if (sorted.length > 0) {
          this.#defer_effects(render_effects);
          this.#defer_effects(effects);
          var target = this;
          var i = sorted.length;
          while (i--) {
            var earlier = sorted[i];
            if (earlier === target) continue;
            earlier.#merge(target);
            target = earlier;
          }
          return target;
        }
      }
      if (this.#is_deferred()) {
        this.#defer_effects(render_effects);
        this.#defer_effects(effects);
        for (const e of this.#skipped_branches) {
          reset_branch(e);
        }
        if (updates.length > 0) {
          return (
            /** @type {Batch} */
            /** @type {unknown} */
            current_batch
          );
        }
        return null;
      }
      const earlier_batch = this.#find_earlier_batch();
      if (earlier_batch) {
        this.#defer_effects(render_effects);
        this.#defer_effects(effects);
        earlier_batch.#merge(this);
        return earlier_batch;
      }
      this.#release_records(true);
      this.#run_callbacks(this.#commit_callbacks);
      var was_flushing_effects = is_flushing_effects;
      var previous_captured_writes = captured_writes;
      try {
        is_flushing_effects = true;
        var earlier_writes = flush_queued_effects(render_effects);
        if (custom_renderers_flag && before_effects !== null) ;
        flush_queued_effects(effects, earlier_writes);
      } finally {
        is_flushing_effects = was_flushing_effects;
        captured_writes = previous_captured_writes;
      }
      this.#deferred?.resolve();
      var next_batch = (
        /** @type {Batch | null} */
        /** @type {unknown} */
        current_batch
      );
      if (this.#pending.size === 0 && (this.#scheduled.length === 0 || next_batch !== null)) {
        this.#unlink();
      }
      if (next_batch !== null) {
        if (teardown_context !== null) {
          for (const [source2, snapshot] of teardown_context.reverted_values) {
            if (next_batch.previous.get(source2)?.wv !== snapshot.wv) {
              teardown_context.reverted_values.delete(source2);
            }
          }
        }
      }
      return next_batch;
    }
    /**
     * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
     * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
     * of their dependencies differ from the ones they last saw (in this batch's view of the world)
     * @param {Iterable<Source>} sources
     */
    #revalidate(sources) {
      return;
    }
    /**
     * Traverse the effect tree, executing effects or stashing
     * them for later execution as appropriate
     * @param {Effect} root
     * @param {Effect[]} effects
     * @param {Effect[]} render_effects
     */
    #traverse(root2, effects, render_effects) {
      root2.f ^= CLEAN;
      var effect2 = root2.first;
      while (effect2 !== null) {
        var flags2 = effect2.f;
        var is_branch = (flags2 & (BRANCH_EFFECT | ROOT_EFFECT)) !== 0;
        var is_skippable_branch = is_branch && (flags2 & CLEAN) !== 0;
        var skip = is_skippable_branch || (flags2 & (INERT | EAGER_EFFECT)) !== 0 || this.#skips(effect2);
        if (!skip && effect2.fn !== null) {
          if (is_branch) {
            effect2.f ^= CLEAN;
          } else if ((flags2 & EFFECT) !== 0) {
            effects.push(effect2);
          } else if (is_dirty(effect2)) {
            update_effect(effect2);
          }
          var child2 = effect2.first;
          if (child2 !== null) {
            effect2 = child2;
            continue;
          }
        }
        while (effect2 !== null) {
          var next2 = effect2.next;
          if (next2 !== null) {
            effect2 = next2;
            break;
          }
          effect2 = effect2.parent;
        }
      }
    }
    #find_earlier_batch() {
      for (var batch = this.prev; batch !== null; batch = batch.prev) {
        if (!batch.is_fork && this.#intersects(batch)) return batch;
      }
      return null;
    }
    /** @param {Batch} batch */
    #intersects(batch) {
      for (const source2 of this.current.keys()) {
        if (batch.current.has(source2)) return true;
      }
      return false;
    }
    /**
     * Take over the writes of a later batch that depends on this one, because it finished first
     * or aborted one of this batch's runs.
     * Values it produced (async results, deriveds) remain valid; block effects select their
     * branches again for this batch, if needed (their selections are keyed by batch)
     * @param {Batch} batch
     */
    #merge(batch) {
      for (const target of batch.merge_requests) this.merge_requests.add(target);
      batch.merge_requests.clear();
      for (const [source2, entry] of batch.current) {
        if (!this.previous.has(source2)) {
          const previous = batch.previous.get(source2);
          if (previous) this.previous.set(source2, previous);
        }
        this.current.set(source2, entry);
      }
      for (const [effect2, deferred2] of batch.async_deriveds) {
        const d = this.async_deriveds.get(effect2);
        if (d && d !== deferred2) deferred2.promise.then(d.resolve, d.reject);
        this.async_deriveds.set(effect2, deferred2);
      }
      for (const [reaction, record] of batch.records ?? []) {
        if ((reaction.f & BLOCK_EFFECT) === 0) {
          this.records?.get(reaction);
          (this.records ??= /* @__PURE__ */ new Map()).set(reaction, record);
          batch.records?.delete(reaction);
        }
      }
      batch.async_deriveds.clear();
      if (batch.#pending.size > 0) {
        for (const [effect2, count] of batch.#pending) {
          this.#pending.set(effect2, (this.#pending.get(effect2) ?? 0) + count);
        }
        batch.#pending.clear();
      }
      if (batch.#decremented.length > 0) {
        for (const effect2 of batch.#decremented) {
          this.#decremented.push(effect2);
        }
        batch.#decremented.length = 0;
      }
      if (batch.#unprocessed.size > 0) {
        for (const [effect2, status] of batch.#unprocessed) {
          this.#add_dirty_effect(effect2, status);
        }
        batch.#unprocessed.clear();
      }
      const discard = () => batch.discard();
      this.oncommit(discard);
      this.ondiscard(discard);
      batch.merged = this;
      batch.#unlink();
    }
    /**
     * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
     * @param {Effect} effect
     * @param {number} status DIRTY or MAYBE_DIRTY
     */
    #add_dirty_effect(effect2, status) {
      if (status === DIRTY || this.#unprocessed.get(effect2) !== DIRTY) {
        this.#unprocessed.set(effect2, status);
      }
    }
    /**
     * @param {Effect[]} effects
     */
    #defer_effects(effects) {
      for (var i = 0; i < effects.length; i += 1) {
        var effect2 = effects[i];
        var status = effect2.f & (DIRTY | MAYBE_DIRTY);
        if (status !== 0) {
          this.#add_dirty_effect(effect2, effect2.dv === null ? MAYBE_DIRTY : status);
          set_signal_status(effect2, CLEAN);
        }
      }
    }
    /**
     * Associate a change to a given source with the current
     * batch, noting its previous and current values (and versions).
     * The source itself is only updated if this is its latest value, i.e. unless this
     * is a fork (whose writes only exist in its own view of the world) or a later batch
     * already wrote to it (e.g. because an async expression resolved in an earlier batch).
     * @param {Value} source
     * @param {any} value
     * @param {boolean} same whether the value equals the real one (it can, if this batch sees another one, see
     * `internal_set`) — in which case the source isn't updated, and the value gets the same version
     * @param {boolean} [error] whether the value is an error (thrown when read, see `runtime.js#get`)
     * @param {Effect[] | null} [updated_during_traversal]
     */
    capture(source2, value, same, error = false, updated_during_traversal = null) {
      var previous = this.previous.get(source2);
      var later = later_writer(this, source2);
      if (previous === void 0) {
        previous = later?.previous.get(source2);
        if (previous === void 0 && (source2.v !== UNINITIALIZED || (source2.f & (DERIVED | ASYNC)) === 0)) {
          previous = {
            v: source2.v,
            wv: source2.wv,
            e: (source2.f & ERROR_VALUE) !== 0,
            assigned: (source2.f & ASSIGNED) !== 0
          };
        }
        if (previous !== void 0) this.previous.set(source2, previous);
      }
      if (is_destroying_effect) {
        teardown_write(source2);
      } else if (previous !== void 0) {
        teardown_context?.reverted_values.set(source2, previous);
        teardown_context?.derived_cache.clear();
      }
      var entry = {
        v: value,
        wv: same ? source2.wv : increment_write_version(),
        e: error,
        // a write to a derived is an assignment
        assigned: (source2.f & DERIVED) !== 0,
        async: (source2.f & ASYNC) !== 0
      };
      this.current.set(source2, entry);
      if (is_flushing_effects) {
        (captured_writes ??= /* @__PURE__ */ new Set()).add(source2);
      }
      batch_values?.set(source2, entry);
      if (same) invalidate_derived_checks();
      view_cache?.delete(
        /** @type {Derived} */
        source2
      );
      if (!this.is_fork && later !== null) later.previous.set(source2, entry);
      if (!this.is_fork && !same && later === null) {
        apply(source2, entry);
      }
      if (!same) {
        seen = null;
        count_deps = 0;
        this.mark(source2, DIRTY, updated_during_traversal);
        seen = null;
      }
    }
    deactivate() {
      current_batch = processing_batch = batch_values = view_cache = view_batch = null;
    }
    flush() {
      var context = push_teardown_context(this.previous);
      try {
        this.#process();
        if (rebases.size > 0) {
          for (const batch of rebases) {
            rebases.delete(batch);
            if (batch.linked && !batch.#decrement_queued) {
              batch.#process();
            }
          }
        }
      } finally {
        flush_count = 0;
        last_scheduled_effect = null;
        collected_effects = null;
        legacy_updates = null;
        teardown_context = context.parent;
        this.deactivate();
      }
    }
    discard() {
      this.#run_callbacks(this.#discard_callbacks);
      for (const deferred2 of this.async_deriveds.values()) {
        deferred2.reject(OBSOLETE);
      }
      this.#unlink();
      this.#deferred?.resolve();
    }
    #commit() {
      return;
    }
    /**
     * Make this batch's writes the real world, part of every other batch's view (see `#commit`).
     * If it has pending work it stays linked, coming first from now on (see `#move_to_front`)
     */
    commit_writes() {
      return;
    }
    /**
     * @param {Effect} effect
     */
    increment(effect2) {
      return;
    }
    /**
     * @param {Effect} effect
     */
    decrement(effect2) {
      return;
    }
    /** @param {(batch: Batch) => void} fn */
    oncommit(fn) {
      this.#commit_callbacks.set(fn, eager_block_writes?.size ? eager_block_writes : null);
    }
    /** @param {(batch: Batch) => void} fn */
    ondiscard(fn) {
      this.#discard_callbacks.set(fn, eager_block_writes?.size ? eager_block_writes : null);
    }
    /**
     * Runs the commit/discard callbacks.
     * A callback that was added while block effects re-ran eagerly detaches the branches that such a run
     * deselected (see `flush_queued_effects`). The teardowns it causes see the writes that applied in the
     * run's view, like they would have during the run: of the values that the current teardown context
     * reverts, the writes of the effects that ran before the one whose writes caused the run are restored.
     * Callbacks run untracked, because a batch can commit while an effect runs (e.g. one that calls `flushSync`)
     * @param {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>} callbacks
     */
    #run_callbacks(callbacks) {
      untrack(() => {
        for (const [fn, writes] of callbacks) {
          if (writes === null) {
            fn(this);
            continue;
          }
          var context = push_teardown_context();
          for (const [source2, write] of writes) {
            if (context.reverted_values.has(source2)) context.reverted_values.set(source2, write);
          }
          try {
            fn(this);
          } finally {
            teardown_context = context.parent;
          }
        }
      });
      callbacks.clear();
    }
    settled() {
      return (this.#deferred ??= deferred()).promise;
    }
    static ensure() {
      if (current_batch === null) {
        const batch = current_batch = new Batch();
        if (processing_batch === null && !is_flushing_sync) {
          queue_micro_task(() => {
            if (!batch.started) {
              batch.flush();
            }
          });
        }
      }
      return current_batch;
    }
    /**
     * Make this the current batch, and its view of the world the active one
     */
    activate() {
      current_batch = this;
      view_batch = this;
      if (last_processed !== this.id) last_processed = null;
      {
        batch_values = view_cache = null;
        return;
      }
    }
    /**
     * The record of `reaction` in this batch's view of the world, i.e. that of this batch
     * or of the (earlier) batches whose changes it includes, if any
     * @param {Reaction} reaction
     * @returns {BatchRecord | undefined}
     */
    get_record(reaction) {
      var record = this.records?.get(reaction);
      var i = this.folded.length;
      while (record === void 0 && i--) {
        record = this.folded[i].records?.get(reaction);
      }
      return record;
    }
    /**
     * @param {Value} signal
     * @param {number} status should be DIRTY or MAYBE_DIRTY
     * @param {Effect[] | null} [updated_during_traversal]
     * @returns {void}
     */
    mark(signal, status, updated_during_traversal = null) {
      var reactions = signal.reactions;
      if (reactions === null) return;
      var length = reactions.length;
      count_deps += length;
      if (count_deps > 1e5 && seen === null) seen = /* @__PURE__ */ new Set();
      if (seen !== null) {
        if (seen.has(signal)) return;
        seen.add(signal);
      }
      for (var i = 0; i < length; i++) {
        var reaction = reactions[i];
        var flags2 = reaction.f;
        var not_dirty = (flags2 & DIRTY) === 0;
        if ((flags2 & DERIVED) !== 0) {
          if (not_dirty) {
            set_signal_status(reaction, status);
          }
          var derived2 = (
            /** @type {Derived} */
            reaction
          );
          view_cache?.delete(derived2);
          this.mark(derived2, MAYBE_DIRTY, updated_during_traversal);
        } else if (not_dirty) {
          var effect2 = (
            /** @type {Effect} */
            reaction
          );
          if ((flags2 & BLOCK_EFFECT) !== 0 && eager_block_effects !== null) {
            set_signal_status(effect2, status);
            eager_block_effects.add(effect2);
          }
          if (updated_during_traversal !== null) {
            set_signal_status(effect2, status);
            updated_during_traversal.push(effect2);
          } else {
            this.schedule(effect2, status);
          }
        }
      }
    }
    /**
     * Schedule `effect` to be (re-)validated when this batch is processed. Its status only applies right
     * away if this is the batch that the current flush processes (next), or if a reaction is running (which
     * may have read what changed). Otherwise, whether an effect is dirty depends on this batch's view of the
     * world, so other batches (which may be processed first) mustn't see it: it is kept with this batch until
     * it is processed, and then checked against the exact versions of its dependencies (i.e. MAYBE_DIRTY)
     * @param {Effect} effect
     * @param {number} status DIRTY or MAYBE_DIRTY
     */
    schedule(effect2, status) {
      last_scheduled_effect = effect2;
      if (view_batch !== null && view_batch !== this && effect2 !== active_reaction) {
        this.#add_dirty_effect(
          effect2,
          (effect2.f & REACTION_IS_UPDATING) !== 0 ? status : MAYBE_DIRTY
        );
        return;
      }
      if (processing_batch !== this && active_reaction === null) {
        if (this.prev !== null || this.next !== null || this.is_fork) {
          this.#add_dirty_effect(effect2, MAYBE_DIRTY);
          return;
        }
        status = MAYBE_DIRTY;
      }
      this.#add(effect2, status);
    }
    /**
     * @param {Effect} effect
     * @param {number} status
     */
    #add(effect2, status) {
      if ((effect2.f & DIRTY) === 0) {
        set_signal_status(effect2, status);
      }
      this.#scheduled.push(effect2);
    }
    /** @param {boolean} commit whether the effects' runs become global state */
    #release_records(commit = false) {
      var records = this.records;
      if (records === null) return;
      this.records = null;
      for (const [reaction, record] of records) {
        if ((reaction.f & (DERIVED | DESTROYED)) === 0) {
          var replaced = (reaction.f & ASYNC) !== 0 && is_outdated(record) && !is_outdated(reaction);
          if (commit && !replaced) {
            promote_record(reaction, record);
            if ((reaction.f & ASYNC) !== 0) {
              for (let b = first_batch; b !== null; b = b.next) {
                if (b !== this && !b.records?.has(reaction)) {
                  b.async_deriveds.get(
                    /** @type {Effect} */
                    reaction
                  )?.reject(OBSOLETE);
                }
              }
            }
          }
          prune_edges(reaction);
        }
      }
    }
    /**
     * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
     * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
     * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
     */
    #move_to_front() {
      return;
    }
    #unlink() {
      if (!this.linked) return;
      var prev = this.prev;
      var next2 = this.next;
      if (prev === null) {
        first_batch = next2;
      } else {
        prev.next = next2;
      }
      if (next2 === null) {
        last_batch = prev;
      } else {
        next2.prev = prev;
      }
      this.linked = false;
      this.#release_records();
    }
  }
  let before_effects = null;
  function flushSync(fn) {
    var was_flushing_sync = is_flushing_sync;
    var previous_view_batch = view_batch !== current_batch ? view_batch : null;
    is_flushing_sync = true;
    try {
      var result;
      if (fn) ;
      while (true) {
        flush_tasks();
        if (current_batch === null) {
          return (
            /** @type {T} */
            result
          );
        }
        current_batch.flush();
      }
    } finally {
      is_flushing_sync = was_flushing_sync;
      view_batch = previous_view_batch;
    }
  }
  function infinite_loop_guard() {
    try {
      effect_update_depth_exceeded();
    } catch (error) {
      invoke_error_boundary(error, last_scheduled_effect);
    }
  }
  var is_flushing_effects = false;
  var captured_writes = null;
  let eager_block_effects = null;
  let eager_block_writes = null;
  function defer_if_pending(effect2) {
    if ((effect2.f & (EFFECT | REACTION_RAN)) !== EFFECT) return false;
    for (var boundary = effect2.b; boundary !== null; boundary = boundary.parent) {
      if (boundary.is_pending) {
        boundary.defer_effect(effect2);
        return true;
      }
    }
    return false;
  }
  function flush_queued_effects(effects, earlier_writes = null) {
    var length = effects.length;
    if (length === 0) return earlier_writes;
    var i = 0;
    while (i < length) {
      var effect2 = effects[i++];
      if ((effect2.f & (DESTROYED | INERT)) === 0 && // don't run if already marked for destruction in the next batch
      // (this can happen if an effect writes a value which e.g. makes an if block falsy)
      !current_batch?.is_skipped(effect2) && !defer_if_pending(effect2) && is_dirty(effect2)) {
        eager_block_effects = /* @__PURE__ */ new Set();
        var version = write_version;
        update_effect(effect2);
        if (effect2.edges === null && effect2.first === null && effect2.nodes === null && effect2.teardown === null && effect2.ac === null) {
          unlink_effect(effect2);
        }
        if (eager_block_effects?.size > 0) {
          var previous_teardown_context = teardown_context;
          if (earlier_writes !== null) push_teardown_context(earlier_writes);
          var previous_eager_block_writes = eager_block_writes;
          eager_block_writes = new Map(earlier_writes);
          try {
            for (const e of eager_block_effects) {
              if ((e.f & (DESTROYED | INERT)) !== 0 || current_batch?.is_skipped(e)) continue;
              const ordered_effects = [e];
              let ancestor = e.parent;
              while (ancestor !== null) {
                if (eager_block_effects.has(ancestor)) {
                  eager_block_effects.delete(ancestor);
                  ordered_effects.push(ancestor);
                }
                ancestor = ancestor.parent;
              }
              for (let j = ordered_effects.length - 1; j >= 0; j--) {
                const e2 = ordered_effects[j];
                if ((e2.f & (DESTROYED | INERT)) !== 0 || current_batch?.is_skipped(e2)) continue;
                update_effect(e2);
              }
            }
          } finally {
            eager_block_writes = previous_eager_block_writes;
            eager_block_effects?.clear();
            teardown_context = previous_teardown_context;
          }
        }
        if (write_version !== version && current_batch !== null && captured_writes !== null) {
          for (const value of captured_writes) {
            var write = current_batch.current.get(value);
            if (write !== void 0 && write.wv > version) {
              (earlier_writes ??= /* @__PURE__ */ new Map()).set(value, write);
            }
          }
        }
      }
      captured_writes?.clear();
    }
    eager_block_effects = null;
    return earlier_writes;
  }
  function later_writer(batch, source2) {
    var later = batch.next;
    while (later !== null && (later.is_fork || !later.current.has(source2))) {
      later = later.next;
    }
    return later;
  }
  function apply(source2, entry) {
    invalidate_derived_checks();
    source2.v = entry.v;
    source2.wv = entry.wv;
    source2.f = entry.e ? source2.f | ERROR_VALUE : source2.f & ~ERROR_VALUE;
    if ((source2.f & DERIVED) !== 0) {
      source2.f |= ASSIGNED;
      update_derived_status(
        /** @type {Derived} */
        source2
      );
    }
  }
  function reset_branch(effect2, force = false) {
    if (!force && (effect2.f & BRANCH_EFFECT) !== 0 && (effect2.f & CLEAN) !== 0) {
      return;
    }
    set_signal_status(effect2, CLEAN);
    var e = effect2.first;
    while (e !== null) {
      reset_branch(e, force);
      e = e.next;
    }
  }
  function source(v, stack) {
    var signal = {
      f: 0,
      v,
      reactions: null,
      equals,
      rv: 0,
      wv: 0
    };
    return signal;
  }
  // @__NO_SIDE_EFFECTS__
  function state(v, stack) {
    const s = source(v);
    push_reaction_value(s);
    return s;
  }
  // @__NO_SIDE_EFFECTS__
  function mutable_source(initial_value, immutable = false, trackable = true) {
    const s = source(initial_value);
    if (!immutable) {
      s.equals = safe_equals;
    }
    return s;
  }
  function check_mutation(source2) {
    if (active_reaction !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
    // to ensure we error if state is set inside an inspect effect
    (!untracking || (active_reaction.f & EAGER_EFFECT) !== 0) && is_runes() && (active_reaction.f & (DERIVED | BLOCK_EFFECT | ASYNC | EAGER_EFFECT)) !== 0 && (current_sources === null || !current_sources.has(source2))) {
      state_unsafe_mutation();
    }
  }
  function set(source2, value, should_proxy = false) {
    check_mutation(source2);
    return unchecked_set(source2, value, should_proxy);
  }
  function unchecked_set(source2, value, should_proxy = false) {
    let new_value = should_proxy ? proxy(value) : value;
    return internal_set(source2, new_value, legacy_updates);
  }
  function internal_set(source2, value, updated_during_traversal = null) {
    var same = source2.equals(value) && (source2.f & ERROR_VALUE) === 0;
    var entry = batch_values?.get(source2);
    if (!same || entry !== void 0 && (entry.e || !source2.equals.call(entry, value))) {
      var batch = Batch.ensure();
      if ((source2.f & (DERIVED | DIRTY | ASSIGNED)) === (DERIVED | DIRTY)) {
        execute_derived(
          /** @type {Derived} */
          source2
        );
      }
      batch.capture(source2, value, same, false, updated_during_traversal);
      if (active_effect !== null && (active_effect.f & CLEAN) !== 0 && (active_effect.f & (BRANCH_EFFECT | ROOT_EFFECT)) === 0) {
        if (untracked_writes === null) {
          set_untracked_writes([source2]);
        } else {
          untracked_writes.push(source2);
        }
      }
    } else if (is_destroying_effect) {
      teardown_write(source2);
    }
    return value;
  }
  function unchecked_increment(source2) {
    unchecked_set(source2, source2.v + 1);
  }
  // @__NO_SIDE_EFFECTS__
  function derived(fn) {
    var flags2 = DERIVED | DIRTY;
    if (active_effect !== null) {
      active_effect.f |= EFFECT_PRESERVED;
    }
    const signal = {
      ctx: component_context,
      deps: null,
      dv: null,
      edges: null,
      effects: null,
      equals,
      f: flags2,
      fn,
      reactions: null,
      rv: 0,
      v: (
        /** @type {V} */
        UNINITIALIZED
      ),
      wv: 0,
      parent: active_effect,
      ac: null
    };
    return signal;
  }
  const OBSOLETE = /* @__PURE__ */ Symbol("obsolete");
  // @__NO_SIDE_EFFECTS__
  function user_derived(fn) {
    const d = /* @__PURE__ */ derived(fn);
    push_reaction_value(d);
    return d;
  }
  function destroy_derived_effects(derived2) {
    var effects = derived2.effects;
    if (effects !== null) {
      derived2.effects = null;
      for (var i = 0; i < effects.length; i += 1) {
        destroy_effect(
          /** @type {Effect} */
          effects[i]
        );
      }
    }
  }
  function execute_derived(derived2) {
    var prev_active_effect = active_effect;
    var parent = derived2.parent;
    if (!is_destroying_effect && parent !== null && derived2.v !== UNINITIALIZED && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
    (parent.f & (DESTROYED | INERT)) !== 0) {
      derived_inert();
      update_derived_status(derived2);
      return derived2.v;
    }
    set_active_effect(parent);
    try {
      destroy_derived_effects(derived2);
      return update_reaction(derived2);
    } finally {
      set_active_effect(prev_active_effect);
    }
  }
  function update_derived(signal) {
    var derived2 = (
      /** @type {Derived} */
      signal
    );
    if (!is_dirty(derived2)) return;
    var records = view_batch?.records;
    var record = records?.get(derived2);
    if (record !== void 0 && is_current(record.deps, record.dv)) {
      records.delete(derived2);
      promote_record(derived2, record);
    } else {
      execute_derived(derived2);
    }
  }
  function get_view(derived2) {
    var cache = (
      /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
      view_cache
    );
    var entry = cache.get(derived2);
    if (entry !== void 0) return entry;
    if (derived_checks !== null && (derived2.f & CONNECTED) === 0) {
      entry = get_view_check(derived2);
      if (entry !== void 0) return entry;
    }
    var checks_version = derived_checks_version;
    var batch = (
      /** @type {Batch} */
      view_batch
    );
    var written = (
      /** @type {Map<Value, BatchValue>} */
      batch_values.get(derived2)
    );
    var held = written ?? derived2;
    var assigned = written === void 0 ? (derived2.f & ASSIGNED) !== 0 : written.assigned;
    var record = (
      /** @type {DerivedRecord | undefined} */
      batch.get_record(derived2)
    );
    if (assigned && !changed_since((record ?? derived2).deps, held.wv)) {
      entry = held;
    } else if (record !== void 0 && is_current(record.deps, record.dv)) {
      entry = record;
    } else if (written === void 0 && !assigned && derived2.dv !== null && is_current(derived2.deps, derived2.dv)) {
      entry = derived2;
    } else {
      execute_derived(derived2);
      entry = /** @type {DerivedRecord | undefined} */
      batch.records?.get(derived2) ?? derived2;
    }
    if ((derived2.f & CONNECTED) !== 0) {
      cache.set(derived2, entry);
    } else if (derived_checks !== null) {
      set_view_check(derived2, entry, checks_version);
    }
    return entry;
  }
  function freeze_derived_effects(derived2) {
    if (derived2.effects === null) return;
    for (const e of derived2.effects) {
      if (e.teardown || (e.f & HAS_ABORT_CONTROLLER) !== 0) {
        e.teardown?.();
        if (e.fn !== null) e.teardown = noop;
        remove_reactions(e);
        destroy_effect_children(e);
      }
    }
  }
  function unfreeze_derived_effects(derived2) {
    if (derived2.effects === null) return;
    for (const e of derived2.effects) {
      if (e.teardown && e.fn !== null) {
        update_effect(e);
      }
    }
  }
  function autofocus(dom, value) {
    if (value) {
      const body = document.body;
      dom.autofocus = true;
      queue_micro_task(() => {
        if (document.activeElement === body) {
          dom.focus();
        }
      });
    }
  }
  let listening_to_form_reset = false;
  function add_form_reset_listener() {
    if (!listening_to_form_reset) {
      listening_to_form_reset = true;
      add_event_listener(
        document,
        "reset",
        (evt) => {
          Promise.resolve().then(() => {
            if (!evt.defaultPrevented) {
              for (
                const e of
                /**@type {HTMLFormElement} */
                evt.target.elements
              ) {
                e[FORM_RESET_HANDLER]?.();
              }
            }
          });
        },
        // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
        { capture: true }
      );
    }
  }
  function without_reactive_context(fn) {
    var previous_reaction = active_reaction;
    var previous_effect = active_effect;
    set_active_reaction(null);
    set_active_effect(null);
    try {
      return fn();
    } finally {
      set_active_reaction(previous_reaction);
      set_active_effect(previous_effect);
    }
  }
  function listen_to_event_and_reset_event(element, event2, handler, on_reset = handler) {
    element.addEventListener(event2, () => without_reactive_context(handler));
    const prev = (
      /** @type {any} */
      element[FORM_RESET_HANDLER]
    );
    if (prev) {
      element[FORM_RESET_HANDLER] = () => {
        prev();
        on_reset(true);
      };
    } else {
      element[FORM_RESET_HANDLER] = () => on_reset(true);
    }
    add_form_reset_listener();
  }
  let is_destroying_effect = false;
  let teardown_version = 0;
  function set_is_destroying_effect(value, version = write_version) {
    is_destroying_effect = value;
    teardown_version = version;
  }
  let teardown_run = { v: void 0, wv: 0, e: false, assigned: false };
  let active_reaction = null;
  let untracking = false;
  function set_active_reaction(reaction) {
    active_reaction = reaction;
  }
  let active_effect = null;
  function set_active_effect(effect2) {
    active_effect = effect2;
  }
  let current_sources = null;
  function push_reaction_value(value) {
    if (active_reaction !== null && ((active_reaction.f & REACTION_IS_UPDATING) !== 0 || (active_reaction.f & DERIVED) !== 0)) {
      (current_sources ??= /* @__PURE__ */ new Set()).add(value);
    }
  }
  let new_deps = null;
  let skipped_deps = 0;
  let view_read_versions = null;
  let untracked_writes = null;
  function set_untracked_writes(value) {
    untracked_writes = value;
  }
  let write_version = 1;
  let read_version = 0;
  let update_version = read_version;
  function set_update_version(value) {
    update_version = value;
  }
  let checked_deps = 0;
  let derived_checks = null;
  let derived_checks_version = 0;
  function invalidate_derived_checks() {
    if (checked_deps !== 0) {
      derived_checks?.clear();
      derived_checks_version++;
    }
  }
  function end_derived_checks() {
    checked_deps = 0;
    derived_checks = null;
  }
  function get_view_check(derived2) {
    if (derived_checks === null) return;
    var check = derived_checks.get(derived2);
    if (check && check.entry.wv === check.wv) return check.entry;
  }
  function set_view_check(derived2, entry, version) {
    if (derived_checks !== null && version === derived_checks_version) {
      derived_checks.set(derived2, { entry, wv: entry.wv });
    }
  }
  function increment_write_version(is_derived = false) {
    if (!is_derived) invalidate_derived_checks();
    return ++write_version;
  }
  function version_of(signal) {
    if (batch_values === null) {
      update_derived(signal);
      return signal.wv;
    }
    if ((signal.f & DERIVED) !== 0) {
      return get_view(
        /** @type {Derived} */
        signal
      ).wv;
    }
    return (batch_values.get(signal) ?? signal).wv;
  }
  function is_current(deps, dv) {
    if (deps !== null) {
      if (checked_deps !== 0 && batch_values !== null) {
        checked_deps += dv.length;
        if (checked_deps > 1e5) derived_checks ??= /* @__PURE__ */ new Map();
      }
      for (var i = 0; i < dv.length; i++) {
        if (version_of(deps[i]) !== dv[i]) return false;
      }
    }
    return true;
  }
  function changed_since(deps, wv, unchanged = null) {
    if (deps !== null) {
      for (var i = 0; i < deps.length; i++) {
        var dep = deps[i];
        if ((dep.f & DERIVED) === 0) {
          if (version_of(dep) > wv) return true;
          continue;
        }
        var run = (
          /** @type {Derived} */
          dep
        );
        if (batch_values === null) {
          update_derived(
            /** @type {Derived} */
            dep
          );
        } else {
          run = get_view(
            /** @type {Derived} */
            dep
          );
        }
        if (run.wv > wv) {
          var assigned = run === dep ? (dep.f & ASSIGNED) !== 0 : !("dv" in run);
          if (assigned) return true;
          if (unchanged === null) {
            unchanged = /* @__PURE__ */ new Set();
          } else if (unchanged.has(run)) {
            continue;
          }
          if (changed_since(
            /** @type {DerivedRecord} */
            run.deps,
            wv,
            unchanged
          )) {
            return true;
          }
          unchanged.add(run);
        }
      }
    }
    return false;
  }
  function run_of(reaction) {
    return (reaction.f & (BLOCK_EFFECT | ASYNC)) !== 0 && view_batch?.get_record(reaction) || reaction;
  }
  function is_dirty(reaction) {
    var flags2 = reaction.f;
    if ((flags2 & (DIRTY | MAYBE_DIRTY)) === 0) {
      return false;
    }
    if ((flags2 & ASSIGNED) !== 0) {
      if (changed_since(reaction.deps, reaction.wv)) return true;
    } else if ((flags2 & DIRTY) !== 0) {
      return true;
    } else {
      var run = run_of(reaction);
      var deps = run.deps;
      var dv = run.dv;
      if (dv === null) return true;
      if (batch_values === null) {
        var checking = checked_deps !== 0;
        var checks_version = derived_checks_version;
        if (checking) {
          checked_deps += dv.length;
          if (checked_deps > 1e5) {
            derived_checks ??= /* @__PURE__ */ new Map();
            if ((flags2 & CONNECTED) === 0 && derived_checks.get(
              /** @type {Derived} */
              reaction
            ) === null) {
              return false;
            }
          }
        }
        for (var i = 0, length = dv.length; i < length; i++) {
          var dependency = (
            /** @type {Value[]} */
            deps[i]
          );
          update_derived(dependency);
          if (dependency.wv !== dv[i]) return true;
        }
        if (checking && (flags2 & (CONNECTED | DERIVED)) === DERIVED && checks_version === derived_checks_version) {
          derived_checks?.set(
            /** @type {Derived} */
            reaction,
            null
          );
        }
      } else if (!is_current(deps, dv)) {
        return true;
      }
    }
    if ((flags2 & CONNECTED) !== 0) {
      set_signal_status(reaction, CLEAN);
    }
    return false;
  }
  function schedule_possible_effect_self_invalidation(value, effect2, seen2) {
    var reactions = value.reactions;
    if (reactions === null) return;
    if (current_sources !== null && current_sources.has(value)) {
      return;
    }
    for (var i = 0; i < reactions.length; i++) {
      var reaction = reactions[i];
      if ((reaction.f & DERIVED) !== 0) {
        var derived2 = (
          /** @type {Derived} */
          reaction
        );
        seen2 ??= /* @__PURE__ */ new Set();
        if (seen2.has(derived2)) continue;
        seen2.add(derived2);
        schedule_possible_effect_self_invalidation(derived2, effect2, seen2);
      } else if (effect2 === reaction) {
        var batch = (
          /** @type {Batch} */
          current_batch
        );
        batch.schedule(effect2, seen2 === void 0 ? DIRTY : MAYBE_DIRTY);
      }
    }
  }
  let abort_controller = null;
  function is_outdated({ deps, dv }) {
    return dv === null || dv.some((version, i) => (
      /** @type {Value[]} */
      deps[i].wv !== version
    ));
  }
  function is_recorded_effect(flags2) {
    if ((flags2 & ASYNC) === 0 && (flags2 & (BLOCK_EFFECT | REACTION_RAN)) !== (BLOCK_EFFECT | REACTION_RAN)) {
      return false;
    }
    return view_batch !== null && view_batch === current_batch;
  }
  function update_reaction(reaction) {
    var previous_deps = new_deps;
    var previous_skipped_deps = skipped_deps;
    var previous_view_read_versions = view_read_versions;
    var previous_untracked_writes = untracked_writes;
    var previous_reaction = active_reaction;
    var previous_sources = current_sources;
    var previous_component_context = component_context;
    var previous_untracking = untracking;
    var previous_update_version = update_version;
    var flags2 = reaction.f;
    new_deps = /** @type {null | Value[]} */
    null;
    skipped_deps = 0;
    view_read_versions = null;
    untracked_writes = null;
    active_reaction = (flags2 & (BRANCH_EFFECT | ROOT_EFFECT)) === 0 ? reaction : null;
    current_sources = null;
    set_component_context(reaction.ctx);
    untracking = false;
    update_version = ++read_version;
    var previous_abort_controller = abort_controller;
    abort_controller = null;
    try {
      reaction.f |= REACTION_IS_UPDATING;
      var fn = (
        /** @type {Function} */
        reaction.fn
      );
      var result = fn();
      reaction.f |= REACTION_RAN;
      update_dependencies(reaction, flags2, result, false);
      if (is_runes() && untracked_writes !== null && !untracking && // bail out if the effect didn't read anything
      (new_deps !== null || skipped_deps > 0) && (reaction.f & (DERIVED | MAYBE_DIRTY | DIRTY)) === 0) {
        for (var i = 0; i < /** @type {Source[]} */
        untracked_writes.length; i++) {
          schedule_possible_effect_self_invalidation(
            untracked_writes[i],
            /** @type {Effect} */
            reaction
          );
        }
      }
      if (previous_reaction !== null && previous_reaction !== reaction) {
        read_version++;
        if (previous_reaction.deps !== null) {
          for (let i2 = 0; i2 < previous_skipped_deps; i2 += 1) {
            previous_reaction.deps[i2].rv = read_version;
          }
        }
        if (previous_deps !== null) {
          for (const dep of previous_deps) {
            dep.rv = read_version;
          }
        }
        if (untracked_writes !== null) {
          if (previous_untracked_writes === null) {
            previous_untracked_writes = untracked_writes;
          } else {
            previous_untracked_writes.push(.../** @type {Source[]} */
            untracked_writes);
          }
        }
      }
      return result;
    } catch (error) {
      var value = error;
      try {
        value = handle_error(error);
      } finally {
        update_dependencies(reaction, flags2, value, value === error);
      }
      return value;
    } finally {
      abort_controller?.signal;
      reaction.f ^= REACTION_IS_UPDATING;
      new_deps = previous_deps;
      skipped_deps = previous_skipped_deps;
      view_read_versions = previous_view_read_versions;
      untracked_writes = previous_untracked_writes;
      active_reaction = previous_reaction;
      current_sources = previous_sources;
      set_component_context(previous_component_context);
      untracking = previous_untracking;
      update_version = previous_update_version;
      abort_controller = previous_abort_controller;
    }
  }
  function update_dependencies(reaction, flags2, value, error) {
    var deps = reaction.deps;
    var length = skipped_deps + (new_deps === null ? 0 : new_deps.length);
    var dv = reaction.dv;
    if ((reaction.f & DESTROYED) !== 0) {
      return;
    }
    if ((flags2 & DERIVED) !== 0 && is_destroying_effect) {
      var wv = 0;
      for (var j = 0; j < length; j++) {
        var dep = j < skipped_deps ? (
          /** @type {Value[]} */
          deps[j]
        ) : (
          /** @type {Value[]} */
          new_deps[j - skipped_deps]
        );
        wv = Math.max(wv, teardown_version_of(dep));
      }
      teardown_run = {
        v: value,
        wv,
        e: error,
        assigned: (flags2 & ASSIGNED) !== 0
      };
      return;
    }
    if ((flags2 & DERIVED) !== 0 && batch_values === null && first_batch !== null && first_batch.next !== null) {
      keep_global_run(
        /** @type {Derived} */
        reaction,
        flags2
      );
    }
    if (new_deps === null && batch_values === null && dv !== null && length === deps?.length && reaction.edges === deps && (flags2 & (BLOCK_EFFECT | ASYNC)) === 0) {
      for (var i = 0; i < length; i++) dv[i] = deps[i].wv;
      if (dv.length !== length) dv.length = length;
      if ((flags2 & DERIVED) !== 0) set_derived_value(
        /** @type {Derived} */
        reaction,
        value,
        error
      );
      return;
    }
    update_record(reaction, flags2, length, value, error);
  }
  function set_derived_value(derived2, value, error) {
    var flags2 = derived2.f & ~ASSIGNED;
    if (error || (flags2 & ERROR_VALUE) !== 0 || !derived2.equals(value)) {
      derived2.v = value;
      derived2.wv = increment_write_version(true);
      flags2 = error ? flags2 | ERROR_VALUE : flags2 & ~ERROR_VALUE;
    }
    derived2.f = flags2;
    update_derived_status(derived2);
  }
  function update_record(reaction, flags2, length, value, error) {
    var should_record = is_recorded_effect(flags2);
    if (batch_values !== null && (flags2 & DERIVED) !== 0) {
      var written = batch_values.get(
        /** @type {Derived} */
        reaction
      );
      if (written !== void 0 && written.wv !== /** @type {Derived} */
      reaction.wv) {
        should_record = true;
      }
    }
    var deps = reaction.deps;
    var read = deps;
    if (new_deps !== null || skipped_deps !== deps?.length) {
      read = skipped_deps === 0 ? new_deps : (
        /** @type {Value[]} */
        deps.slice(0, skipped_deps).concat(new_deps ?? [])
      );
    }
    var dv = !should_record && batch_values === null && reaction.dv !== null ? reaction.dv : [];
    for (var i = 0; i < length; i++) {
      var dep = (
        /** @type {Value[]} */
        read[i]
      );
      dv[i] = seen_version(dep);
      if (batch_values !== null && (flags2 & DERIVED) !== 0 && (dv[i] !== dep.wv || (dep.f & (DERIVED | CLEAN)) === DERIVED)) {
        should_record = true;
      }
    }
    if (dv.length !== length) dv.length = length;
    if (!should_record && batch_values !== null && (flags2 & DERIVED) !== 0) {
      keep_global_run(
        /** @type {Derived} */
        reaction,
        flags2
      );
    }
    var keep = should_record || has_batch_record(reaction);
    var tracking = effect_tracking() && (reaction.f & CONNECTED) !== 0;
    var edges = reaction.edges;
    if (should_record && edges !== null) {
      if (new_deps !== null) {
        reaction.edges = edges = edges.slice();
        for (dep of new_deps) {
          if (!includes.call(edges, dep)) {
            edges.push(dep);
            if (tracking) (dep.reactions ??= []).push(reaction);
          }
        }
      }
    } else if (!keep && edges === deps) {
      if (edges !== null) {
        for (i = skipped_deps; i < edges.length; i++) remove_reaction(reaction, edges[i]);
      }
      if (tracking && new_deps !== null) {
        for (dep of new_deps) (dep.reactions ??= []).push(reaction);
      }
      reaction.edges = read;
    } else {
      var added = new Set(read);
      if (keep) {
        for (var b = first_batch; b !== null; b = b.next) {
          for (dep of b.records?.get(reaction)?.deps ?? []) added.add(dep);
        }
      }
      var next2 = keep ? Array.from(added) : read;
      for (dep of edges ?? []) {
        if (!added.delete(dep)) remove_reaction(reaction, dep);
      }
      if (tracking) {
        for (dep of added) (dep.reactions ??= []).push(reaction);
      }
      reaction.edges = next2;
    }
    if (should_record) {
      var batch = (
        /** @type {Batch} */
        view_batch
      );
      (batch.records ??= /* @__PURE__ */ new Map()).set(
        reaction,
        (flags2 & DERIVED) !== 0 ? {
          deps: read,
          dv,
          v: value,
          e: error,
          wv: derived_version(
            /** @type {Derived} */
            reaction,
            batch,
            value,
            error
          ),
          ac: abort_controller
        } : { deps: read, dv, ac: abort_controller }
      );
    } else {
      reaction.deps = read;
      reaction.dv = dv;
      if ((flags2 & DERIVED) !== 0) {
        set_derived_value(
          /** @type {Derived} */
          reaction,
          value,
          error
        );
        view_batch?.records?.delete(reaction);
      }
    }
  }
  function keep_global_run(derived2, flags2) {
    var dv = derived2.dv;
    if (
      // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
      dv === null || dv.length === 0 || // an assigned value isn't a run, see `get_view`
      (flags2 & ASSIGNED) !== 0
    ) {
      return;
    }
    var record;
    for (var batch = first_batch; batch !== null; batch = batch.next) {
      if (batch !== view_batch && !batch.records?.has(derived2)) {
        {
          record ??= {
            deps: derived2.deps,
            dv: dv.slice(),
            v: derived2.v,
            wv: derived2.wv,
            e: (flags2 & ERROR_VALUE) !== 0
          };
          (batch.records ??= /* @__PURE__ */ new Map()).set(derived2, record);
        }
      }
    }
  }
  function seen_version(signal) {
    if (batch_values === null) return signal.wv;
    if ((signal.f & DERIVED) !== 0) {
      var cache = (
        /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
        view_cache
      );
      var cached = cache.get(
        /** @type {Derived} */
        signal
      );
      if (cached !== void 0) return cached.wv;
      return view_read_versions?.get(
        /** @type {Derived} */
        signal
      ) ?? -1;
    }
    return (batch_values.get(signal) ?? signal).wv;
  }
  function derived_version(derived2, batch, value, error) {
    if (!error) {
      var previous = (
        /** @type {DerivedRecord | undefined} */
        batch.get_record(derived2)
      );
      if (previous !== void 0 && !previous.e && derived2.equals.call(previous, value)) {
        return previous.wv;
      }
      if ((derived2.f & ERROR_VALUE) === 0 && derived2.equals(value)) return derived2.wv;
    }
    return increment_write_version(true);
  }
  function promote_record(reaction, record) {
    reaction.deps = record.deps;
    reaction.dv = (reaction.f & DERIVED) !== 0 ? record.dv.slice() : record.dv;
    if ((reaction.f & DERIVED) !== 0) {
      var derived2 = (
        /** @type {Derived} */
        reaction
      );
      derived2.v = record.v;
      derived2.wv = /** @type {number} */
      record.wv;
      derived2.f = (record.e ? derived2.f | ERROR_VALUE : derived2.f & ~ERROR_VALUE) & ~ASSIGNED;
      update_derived_status(derived2);
    }
    reaction.ac = record.ac ?? null;
    record.ac = null;
  }
  function has_batch_record(reaction) {
    for (var batch = first_batch; batch !== null; batch = batch.next) {
      if (batch.records?.has(reaction)) return true;
    }
    return false;
  }
  function prune_edges(effect2) {
    var edges = effect2.edges;
    var deps = effect2.deps;
    if (edges === deps || has_batch_record(effect2)) return;
    for (
      var dep of
      /** @type {Value[]} */
      edges
    ) {
      if (deps === null || !includes.call(deps, dep)) remove_reaction(effect2, dep);
    }
    effect2.edges = deps;
  }
  function add_reaction(signal, reaction) {
    var reactions = signal.reactions ??= [];
    if (!includes.call(reactions, reaction)) reactions.push(reaction);
  }
  function remove_reaction(signal, dependency) {
    let reactions = dependency.reactions;
    if (reactions !== null) {
      var index = index_of.call(reactions, signal);
      if (index !== -1) {
        var new_length = reactions.length - 1;
        if (new_length === 0) {
          reactions = dependency.reactions = null;
        } else {
          reactions[index] = reactions[new_length];
          reactions.pop();
        }
      }
    }
    if (reactions === null && (dependency.f & DERIVED) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
    // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
    // allows us to skip the expensive work of disconnecting and immediately reconnecting it
    (new_deps === null || !includes.call(new_deps, dependency))) {
      var derived2 = (
        /** @type {Derived} */
        dependency
      );
      if ((derived2.f & CONNECTED) !== 0) {
        derived2.f ^= CONNECTED;
        view_cache?.delete(derived2);
      }
      if (derived2.v !== UNINITIALIZED) {
        update_derived_status(derived2);
      }
      freeze_derived_effects(derived2);
      remove_reactions(derived2);
    }
  }
  function remove_reactions(signal) {
    var dependencies = signal.edges;
    if (dependencies === null) return;
    for (var i = 0; i < dependencies.length; i++) {
      remove_reaction(signal, dependencies[i]);
    }
  }
  function update_effect(effect2) {
    var flags2 = effect2.f;
    if ((flags2 & DESTROYED) !== 0) {
      return;
    }
    set_signal_status(effect2, CLEAN);
    var previous_effect = active_effect;
    active_effect = effect2;
    try {
      if ((flags2 & (BLOCK_EFFECT | MANAGED_EFFECT)) !== 0) {
        destroy_block_effect_children(effect2);
      } else {
        destroy_effect_children(effect2);
      }
      execute_effect_teardown(effect2);
      var teardown2 = update_reaction(effect2);
      effect2.teardown = typeof teardown2 === "function" ? teardown2 : null;
      effect2.wv = write_version;
      var dep;
      if (DEV && tracing_mode_flag && (effect2.f & DIRTY) !== 0 && effect2.edges !== null) ;
    } finally {
      active_effect = previous_effect;
    }
  }
  async function tick() {
    await Promise.resolve();
    flushSync();
  }
  function get$1(signal) {
    var flags2 = signal.f;
    var is_derived = (flags2 & DERIVED) !== 0;
    var should_connect = false;
    var late_reader = null;
    if (active_reaction !== null && !untracking) {
      var destroyed = active_effect !== null && (active_effect.f & DESTROYED) !== 0;
      if (!destroyed && (current_sources === null || !current_sources.has(signal))) {
        should_connect = is_derived && (signal.f & CONNECTED) === 0 && (active_reaction.f & CONNECTED) !== 0;
        var deps = active_reaction.deps;
        if ((active_reaction.f & REACTION_IS_UPDATING) !== 0) {
          if (signal.rv < read_version) {
            signal.rv = read_version;
            if (new_deps === null && deps !== null && deps[skipped_deps] === signal) {
              skipped_deps++;
            } else if (new_deps === null) {
              new_deps = [signal];
            } else {
              new_deps.push(signal);
            }
          }
        } else {
          late_reader = active_reaction;
          var edges = active_reaction.edges;
          if (edges === null || !includes.call(edges, signal)) {
            active_reaction.edges = edges === null ? [signal] : [...edges, signal];
          }
          add_reaction(signal, active_reaction);
        }
      }
    }
    if (is_destroying_effect) {
      var held = teardown_view(signal);
      if (held !== void 0) {
        if (held.e) throw held.v;
        return held.v;
      }
    }
    var view;
    if (is_derived) {
      var derived2 = (
        /** @type {Derived} */
        signal
      );
      var is_new = (derived2.f & REACTION_RAN) === 0;
      if (should_connect) {
        derived2.f |= CONNECTED;
      }
      if ((flags2 & CONNECTED) === 0 && !is_new && checked_deps === 0) {
        checked_deps = 1;
        try {
          if (batch_values === null) {
            update_derived(derived2);
          } else {
            view = get_view(derived2);
          }
        } finally {
          end_derived_checks();
        }
      } else if (batch_values === null) {
        update_derived(derived2);
      } else {
        view = get_view(derived2);
      }
      if (view !== void 0 && (derived2.f & CONNECTED) === 0 && active_reaction !== null && !untracking && (active_reaction.f & REACTION_IS_UPDATING) !== 0) {
        var seen2 = (view_read_versions ??= /* @__PURE__ */ new Map()).get(derived2);
        view_read_versions.set(derived2, seen2 === void 0 || seen2 === view.wv ? view.wv : -1);
      }
      if (should_connect && !is_new) {
        unfreeze_derived_effects(derived2);
        reconnect(derived2);
      }
    } else if (batch_values !== null) {
      view = batch_values.get(signal);
    }
    if (late_reader !== null) {
      record_late_read(late_reader, signal, view === void 0 ? signal.wv : view.wv);
    }
    if (view !== void 0 && view !== signal) {
      if (view.e) throw view.v;
      return view.v;
    }
    if ((signal.f & ERROR_VALUE) !== 0) {
      throw signal.v;
    }
    return signal.v;
  }
  function record_late_read(reaction, signal, version) {
    var run = run_of(reaction);
    var deps = run.deps;
    if (run.dv !== null && (deps === null || !includes.call(deps, signal))) {
      run.deps = deps === null ? [signal] : [...deps, signal];
      run.dv.push(version);
    }
  }
  function reconnect(derived2) {
    derived2.f |= CONNECTED;
    if (derived2.edges === null) return;
    for (const dep of derived2.edges) {
      add_reaction(dep, derived2);
      if ((dep.f & DERIVED) !== 0 && (dep.f & CONNECTED) === 0) {
        unfreeze_derived_effects(
          /** @type {Derived} */
          dep
        );
        reconnect(
          /** @type {Derived} */
          dep
        );
      }
    }
  }
  function teardown_view(signal) {
    var written = signal.wv > teardown_version ? void 0 : teardown_context?.reverted_values.get(signal);
    if ((signal.f & DERIVED) === 0) return written;
    var derived2 = (
      /** @type {Derived} */
      signal
    );
    var cache = (teardown_context ?? push_teardown_context()).derived_cache;
    var record = cache.get(derived2);
    if (record !== void 0) return record;
    var held = written ?? batch_values?.get(derived2);
    var assigned = held === void 0 ? (derived2.f & ASSIGNED) !== 0 : held.assigned;
    var dv = held === void 0 && !assigned ? derived2.dv : null;
    var deps = derived2.deps ?? [];
    var holds = assigned || dv !== null;
    var length = dv?.length ?? deps.length;
    held ??= {
      v: derived2.v,
      wv: derived2.wv,
      e: (derived2.f & ERROR_VALUE) !== 0,
      assigned: (derived2.f & ASSIGNED) !== 0
    };
    for (var i = 0; holds && i < length; i++) {
      var version = teardown_version_of(deps[i]);
      holds = dv === null ? version <= held.wv : version === dv[i];
    }
    if (holds) {
      record = held;
    } else {
      execute_derived(derived2);
      record = teardown_run;
      if (held.wv < record.wv && !held.e && !record.e && derived2.equals.call(held, record.v)) {
        record.wv = held.wv;
      }
    }
    cache.set(derived2, record);
    return record;
  }
  function teardown_version_of(signal) {
    return (teardown_view(signal) ?? batch_values?.get(signal) ?? signal).wv;
  }
  function untrack(fn) {
    var previous_untracking = untracking;
    try {
      untracking = true;
      return fn();
    } finally {
      untracking = previous_untracking;
    }
  }
  function validate_effect(rune) {
    if (active_effect === null) {
      if (active_reaction === null) {
        effect_orphan();
      }
      effect_in_unowned_derived();
    }
    if (is_destroying_effect) {
      effect_in_teardown();
    }
  }
  function push_effect(effect2, parent_effect) {
    var parent_last = parent_effect.last;
    if (parent_last === null) {
      parent_effect.last = parent_effect.first = effect2;
    } else {
      parent_last.next = effect2;
      effect2.prev = parent_last;
      parent_effect.last = effect2;
    }
  }
  function create_effect(type, fn) {
    var parent = active_effect;
    if (parent !== null && (parent.f & INERT) !== 0) {
      type |= INERT;
    }
    var effect2 = {
      ctx: component_context,
      deps: null,
      dv: null,
      edges: null,
      nodes: null,
      f: type | DIRTY | CONNECTED,
      first: null,
      fn,
      last: null,
      next: null,
      parent,
      b: parent && parent.b,
      prev: null,
      teardown: null,
      wv: 0,
      ac: null,
      r: current_renderer
    };
    var e = effect2;
    if ((type & EFFECT) !== 0) {
      if (collected_effects !== null) {
        collected_effects.push(effect2);
      } else {
        Batch.ensure().schedule(effect2, DIRTY);
      }
    } else if (fn !== null) {
      try {
        update_effect(effect2);
      } catch (e2) {
        destroy_effect(effect2);
        throw e2;
      }
      if (e.edges === null && e.teardown === null && e.nodes === null && e.first === e.last && // either `null`, or a singular child
      (e.f & EFFECT_PRESERVED) === 0) {
        e = e.first;
        if ((type & BLOCK_EFFECT) !== 0 && (type & EFFECT_TRANSPARENT) !== 0 && e !== null) {
          e.f |= EFFECT_TRANSPARENT;
        }
      }
    }
    if (e !== null) {
      e.parent = parent;
      if (parent !== null) {
        push_effect(e, parent);
      }
      if (active_reaction !== null && (active_reaction.f & DERIVED) !== 0 && (type & ROOT_EFFECT) === 0) {
        var derived2 = (
          /** @type {Derived} */
          active_reaction
        );
        (derived2.effects ??= []).push(e);
      }
    }
    return effect2;
  }
  function effect_tracking() {
    return active_reaction !== null && !untracking;
  }
  function teardown(fn) {
    const effect2 = create_effect(RENDER_EFFECT, null);
    set_signal_status(effect2, CLEAN);
    effect2.teardown = fn;
    return effect2;
  }
  function user_effect(fn) {
    validate_effect();
    var flags2 = (
      /** @type {Effect} */
      active_effect.f
    );
    var defer = !active_reaction && (flags2 & BRANCH_EFFECT) !== 0 && component_context !== null && !component_context.i;
    if (defer) {
      var context = (
        /** @type {ComponentContext} */
        component_context
      );
      (context.e ??= []).push(fn);
    } else {
      return create_user_effect(fn);
    }
  }
  function create_user_effect(fn) {
    return create_effect(EFFECT | USER_EFFECT, fn);
  }
  function effect_root(fn) {
    Batch.ensure();
    const effect2 = create_effect(ROOT_EFFECT | EFFECT_PRESERVED, fn);
    return () => {
      destroy_effect(effect2);
    };
  }
  function component_root(fn) {
    Batch.ensure();
    const effect2 = create_effect(ROOT_EFFECT | EFFECT_PRESERVED, fn);
    return (options = {}) => {
      return new Promise((fulfil) => {
        if (options.outro) {
          pause_effect(effect2, () => {
            destroy_effect(effect2);
            fulfil(void 0);
          });
        } else {
          destroy_effect(effect2);
          fulfil(void 0);
        }
      });
    };
  }
  function effect(fn) {
    return create_effect(EFFECT, fn);
  }
  function render_effect(fn, flags2 = 0) {
    return create_effect(RENDER_EFFECT | flags2, fn);
  }
  function template_effect(fn, sync = [], async = [], blockers = []) {
    flatten(blockers, sync, async, (values) => {
      create_effect(RENDER_EFFECT, () => {
        fn(...values.map(get$1));
      });
    });
  }
  function block(fn, flags2 = 0) {
    var effect2 = create_effect(BLOCK_EFFECT | flags2, fn);
    return effect2;
  }
  function managed(fn, flags2 = 0) {
    var effect2 = create_effect(MANAGED_EFFECT | flags2, fn);
    return effect2;
  }
  function branch(fn) {
    return create_effect(BRANCH_EFFECT | EFFECT_PRESERVED, fn);
  }
  function execute_effect_teardown(effect2) {
    var teardown2 = effect2.teardown;
    if (teardown2 !== null) {
      const previously_destroying_effect = is_destroying_effect;
      const previous_teardown_version = teardown_version;
      const previous_teardown_context = teardown_context;
      const previous_reaction = active_reaction;
      set_is_destroying_effect(true);
      set_active_reaction(null);
      try {
        teardown2.call(null);
      } catch (error) {
        invoke_error_boundary(error, effect2.parent);
      } finally {
        set_is_destroying_effect(previously_destroying_effect, previous_teardown_version);
        set_teardown_context(previous_teardown_context);
        set_active_reaction(previous_reaction);
      }
    }
  }
  function destroy_effect_children(signal, remove_dom = false) {
    var effect2 = signal.first;
    signal.first = signal.last = null;
    while (effect2 !== null) {
      var next2 = effect2.next;
      if ((effect2.f & ROOT_EFFECT) !== 0) {
        effect2.parent = null;
      } else {
        destroy_effect(effect2, remove_dom);
      }
      effect2 = next2;
    }
  }
  function destroy_block_effect_children(signal) {
    var effect2 = signal.first;
    while (effect2 !== null) {
      var next2 = effect2.next;
      if ((effect2.f & BRANCH_EFFECT) === 0) {
        destroy_effect(effect2);
      }
      effect2 = next2;
    }
  }
  function destroy_effect(effect2, remove_dom = true) {
    var removed = false;
    try {
      if ((remove_dom || (effect2.f & HEAD_EFFECT) !== 0) && effect2.nodes !== null && effect2.nodes.end !== null) {
        remove_effect_dom(
          effect2.nodes.start,
          /** @type {TemplateNode} */
          effect2.nodes.end
        );
        removed = true;
      }
      effect2.f |= DESTROYING;
      destroy_effect_children(effect2, remove_dom && !removed);
      remove_reactions(effect2);
      var transitions = effect2.nodes && effect2.nodes.t;
      if (transitions !== null) {
        for (const transition of transitions) {
          transition.stop();
        }
      }
      execute_effect_teardown(effect2);
    } finally {
    }
    effect2.f ^= DESTROYING;
    effect2.f |= DESTROYED;
    var parent = effect2.parent;
    if (parent !== null && parent.first !== null) {
      unlink_effect(effect2);
    }
    effect2.next = effect2.prev = effect2.teardown = effect2.ctx = effect2.deps = effect2.dv = effect2.edges = effect2.fn = effect2.nodes = effect2.ac = effect2.b = effect2.r = null;
  }
  function remove_effect_dom(node, end) {
    while (node !== null) {
      var next2 = node === end ? null : /* @__PURE__ */ get_next_sibling(node);
      remove_node(
        /** @type {ChildNode} */
        node
      );
      node = next2;
    }
  }
  function unlink_effect(effect2) {
    var parent = effect2.parent;
    var prev = effect2.prev;
    var next2 = effect2.next;
    if (prev !== null) prev.next = next2;
    if (next2 !== null) next2.prev = prev;
    if (parent !== null) {
      if (parent.first === effect2) parent.first = next2;
      if (parent.last === effect2) parent.last = prev;
    }
  }
  function pause_effect(effect2, callback, destroy = true) {
    var transitions = [];
    effect2.f |= PAUSED;
    pause_children(effect2, transitions, true);
    var fn = () => {
      if (destroy) destroy_effect(effect2);
      if (callback) callback();
    };
    var remaining = transitions.length;
    if (remaining > 0) {
      var context = teardown_context;
      var check = () => {
        if (!--remaining) {
          var previous_context = teardown_context;
          try {
            if (context) {
              context.derived_cache.clear();
              set_teardown_context(context);
            }
            fn();
          } finally {
            if (context) set_teardown_context(previous_context);
          }
        }
      };
      for (var transition of transitions) {
        transition.out(check);
      }
    } else {
      fn();
    }
  }
  function pause_children(effect2, transitions, local) {
    if ((effect2.f & INERT) !== 0) return;
    effect2.f ^= INERT;
    var t = effect2.nodes && effect2.nodes.t;
    if (t !== null) {
      for (const transition of t) {
        if (transition.is_global || local) {
          transitions.push(transition);
        }
      }
    }
    var child2 = effect2.first;
    while (child2 !== null) {
      var sibling2 = child2.next;
      if ((child2.f & ROOT_EFFECT) === 0) {
        var transparent = (child2.f & EFFECT_TRANSPARENT) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (child2.f & BRANCH_EFFECT) !== 0 && (effect2.f & BLOCK_EFFECT) !== 0;
        pause_children(child2, transitions, transparent ? local : false);
      }
      child2 = sibling2;
    }
  }
  function resume_effect(effect2) {
    effect2.f &= ~PAUSED;
    resume_children(effect2, true);
  }
  function resume_children(effect2, local) {
    if ((effect2.f & PAUSED) !== 0) return;
    if ((effect2.f & INERT) === 0) return;
    effect2.f ^= INERT;
    var needs_reveal = async_mode_flag;
    if ((effect2.f & CLEAN) === 0 || needs_reveal) {
      Batch.ensure().schedule(effect2, MAYBE_DIRTY);
    }
    var child2 = effect2.first;
    while (child2 !== null) {
      var sibling2 = child2.next;
      var transparent = (child2.f & EFFECT_TRANSPARENT) !== 0 || (child2.f & BRANCH_EFFECT) !== 0;
      resume_children(child2, transparent ? local : false);
      child2 = sibling2;
    }
    var t = effect2.nodes && effect2.nodes.t;
    if (t !== null) {
      for (const transition of t) {
        if (transition.is_global || local) {
          transition.in();
        }
      }
    }
  }
  function move_effect(effect2, fragment) {
    if (!effect2.nodes) return;
    try {
      var node = effect2.nodes.start;
      var end = effect2.nodes.end;
      while (node !== null) {
        var next2 = node === end ? null : /* @__PURE__ */ get_next_sibling(node);
        append_child(fragment, node);
        node = next2;
      }
    } finally {
    }
  }
  function subscribe_to_store(store2, run, invalidate) {
    if (store2 == null) {
      run(void 0);
      return noop;
    }
    const unsub = untrack(
      () => store2.subscribe(
        run,
        // @ts-expect-error
        invalidate
      )
    );
    return unsub.unsubscribe ? () => unsub.unsubscribe() : unsub;
  }
  const subscriber_queue = [];
  function writable(value, start = noop) {
    let stop = null;
    const subscribers = /* @__PURE__ */ new Set();
    function set2(new_value) {
      if (safe_not_equal(value, new_value)) {
        value = new_value;
        if (stop) {
          const run_queue = !subscriber_queue.length;
          for (const subscriber of subscribers) {
            subscriber[1]();
            subscriber_queue.push(subscriber, value);
          }
          if (run_queue) {
            for (let i = 0; i < subscriber_queue.length; i += 2) {
              subscriber_queue[i][0](subscriber_queue[i + 1]);
            }
            subscriber_queue.length = 0;
          }
        }
      }
    }
    function update(fn) {
      set2(fn(
        /** @type {T} */
        value
      ));
    }
    function subscribe(run, invalidate = noop) {
      const subscriber = [run, invalidate];
      subscribers.add(subscriber);
      if (subscribers.size === 1) {
        stop = start(set2, update) || noop;
      }
      run(
        /** @type {T} */
        value
      );
      return () => {
        subscribers.delete(subscriber);
        if (subscribers.size === 0 && stop) {
          stop();
          stop = null;
        }
      };
    }
    return { set: set2, update, subscribe };
  }
  function get(store2) {
    let value;
    subscribe_to_store(store2, (_) => value = _)();
    return value;
  }
  function store(defaultValue) {
    const scope = {
      get: (name) => {
        return get(scope.store)[name];
      },
      set: (name, value) => {
        if (typeof name === "string") {
          Object.assign(get(scope.store), {
            [name]: value
          });
        } else {
          Object.assign(get(scope.store), name);
        }
        scope.store.set(get(scope.store));
      },
      store: writable(defaultValue)
    };
    return scope;
  }
  globalThis.$altcha = globalThis.$altcha || {
    algorithms: /* @__PURE__ */ new Map(),
    defaults: store({}),
    i18n: store({}),
    instances: /* @__PURE__ */ new Set(),
    plugins: /* @__PURE__ */ new Set()
  };
  const i18n$13 = {
    ariaLinkLabel: "Altcha (official website, opens in new tab)",
    audioError: "The audio could not be played. Get a new code to try again.",
    cancel: "Cancel",
    close: "Close verification window",
    codeImageAlt: "CAPTCHA image of the code to enter",
    enterCode: "Enter code",
    enterCodeAria: "Enter the code from the image. Press Space to hear the code.",
    enterCodeFromImage: "To confirm you’re not a robot, enter the code from the image below.",
    error: "Verification failed. Try again later.",
    expired: "Verification expired. Try again.",
    footer: 'Protected by <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (official website, opens in new tab)">ALTCHA</a>',
    getAudioChallenge: "Play the code audio",
    label: "I’m not a robot",
    loading: "Loading...",
    reload: "Get a new code",
    verify: "Verify",
    verificationRequired: "Verification required!",
    verified: "Verified",
    verifying: "Verifying...",
    waitAlert: "Verifying... please wait."
  };
  globalThis.$altcha.i18n.set("en", i18n$13);
  if (typeof window !== "undefined") init_operations();
  const PUBLIC_VERSION = "5";
  if (typeof window !== "undefined") {
    ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(PUBLIC_VERSION);
  }
  function is_capture_event(name) {
    return name.endsWith("capture") && name !== "gotpointercapture" && name !== "lostpointercapture";
  }
  const DELEGATED_EVENTS = [
    "beforeinput",
    "click",
    "change",
    "dblclick",
    "contextmenu",
    "focusin",
    "focusout",
    "input",
    "keydown",
    "keyup",
    "mousedown",
    "mousemove",
    "mouseout",
    "mouseover",
    "mouseup",
    "pointerdown",
    "pointermove",
    "pointerout",
    "pointerover",
    "pointerup",
    "touchend",
    "touchmove",
    "touchstart"
  ];
  function can_delegate_event(event_name) {
    return DELEGATED_EVENTS.includes(event_name);
  }
  const ATTRIBUTE_ALIASES = {
    // no `class: 'className'` because we handle that separately
    formnovalidate: "formNoValidate",
    ismap: "isMap",
    nomodule: "noModule",
    playsinline: "playsInline",
    readonly: "readOnly",
    defaultvalue: "defaultValue",
    defaultchecked: "defaultChecked",
    srcobject: "srcObject",
    novalidate: "noValidate",
    allowfullscreen: "allowFullscreen",
    disablepictureinpicture: "disablePictureInPicture",
    disableremoteplayback: "disableRemotePlayback"
  };
  function normalize_attribute(name) {
    name = name.toLowerCase();
    return ATTRIBUTE_ALIASES[name] ?? name;
  }
  const PASSIVE_EVENTS = ["touchstart", "touchmove"];
  function is_passive_event(name) {
    return PASSIVE_EVENTS.includes(name);
  }
  const event_symbol = /* @__PURE__ */ Symbol("events");
  const propagation_stopped_at = /* @__PURE__ */ Symbol("propagation stopped at");
  const all_registered_events = /* @__PURE__ */ new Set();
  const root_event_handles = /* @__PURE__ */ new Set();
  function create_event(event_name, dom, handler, options = {}) {
    function target_handler(...args) {
      var event2 = (
        /** @type {Event} */
        args[0]
      );
      if (!options.capture) {
        handle_event_propagation.call(dom, event2);
      }
      if (options.capture || event2[propagation_stopped_at] !== dom) {
        return without_reactive_context(() => {
          return handler?.call(this, event2);
        });
      }
    }
    add_event_listener(dom, event_name, target_handler, options);
    return target_handler;
  }
  function event(event_name, dom, handler, capture, passive) {
    var options = { capture, passive };
    var target_handler = create_event(event_name, dom, handler, options);
    if (
      // if there's a renderer we will never add to body, window or document.
      dom === document.body || // @ts-ignore
      dom === window || // @ts-ignore
      dom === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
      dom instanceof HTMLMediaElement
    ) {
      teardown(() => {
        remove_event_listener(dom, event_name, target_handler, options);
      });
    }
  }
  function delegated(event_name, element, handler) {
    (element[event_symbol] ??= {})[event_name] = handler;
  }
  function delegate(events) {
    for (var i = 0; i < events.length; i++) {
      all_registered_events.add(events[i]);
    }
    for (var fn of root_event_handles) {
      fn(events);
    }
  }
  const delegated_listeners = /* @__PURE__ */ new Map();
  function listen_to_delegated_events(target) {
    var registered_events = /* @__PURE__ */ new Set();
    var event_handle = (events) => {
      for (var i = 0; i < events.length; i++) {
        var event_name = events[i];
        if (registered_events.has(event_name)) continue;
        registered_events.add(event_name);
        var passive = is_passive_event(event_name);
        for (const node of [target, document]) {
          var counts = delegated_listeners.get(node);
          if (counts === void 0) {
            counts = /* @__PURE__ */ new Map();
            delegated_listeners.set(node, counts);
          }
          var count = counts.get(event_name);
          if (count === void 0) {
            node.addEventListener(event_name, handle_event_propagation, { passive });
            counts.set(event_name, 1);
          } else {
            counts.set(event_name, count + 1);
          }
        }
      }
    };
    event_handle(array_from(all_registered_events));
    root_event_handles.add(event_handle);
    return () => {
      for (var event_name of registered_events) {
        for (const node of [target, document]) {
          var counts = (
            /** @type {Map<string, number>} */
            delegated_listeners.get(node)
          );
          var count = (
            /** @type {number} */
            counts.get(event_name)
          );
          if (--count == 0) {
            node.removeEventListener(event_name, handle_event_propagation);
            counts.delete(event_name);
            if (counts.size === 0) {
              delegated_listeners.delete(node);
            }
          } else {
            counts.set(event_name, count);
          }
        }
      }
      root_event_handles.delete(event_handle);
    };
  }
  let last_propagated_event = null;
  let last_propagated_event_clear_scheduled = false;
  function handle_event_propagation(event2) {
    var handler_element = this;
    var was_stopped = event2.cancelBubble;
    if (was_stopped && event2[propagation_stopped_at] === handler_element) return;
    if (!was_stopped) {
      delete event2[propagation_stopped_at];
    }
    var owner_document = (
      /** @type {Node} */
      handler_element.ownerDocument
    );
    var event_name = event2.type;
    var path = event2.composedPath?.() || [];
    var current_target = (
      /** @type {null | Element} */
      path[0] || event2.target
    );
    last_propagated_event = event2;
    if (!last_propagated_event_clear_scheduled) {
      last_propagated_event_clear_scheduled = true;
      setTimeout(() => {
        last_propagated_event_clear_scheduled = false;
        last_propagated_event = null;
      });
    }
    var path_idx = 0;
    var handled_at = last_propagated_event === event2 && event2[event_symbol];
    if (handled_at) {
      var at_idx = path.indexOf(handled_at);
      if (at_idx !== -1 && (handler_element === document || handler_element === /** @type {any} */
      window)) {
        event2[event_symbol] = handler_element;
        return;
      }
      var handler_idx = path.indexOf(handler_element);
      if (handler_idx === -1) {
        return;
      }
      if (at_idx <= handler_idx) {
        path_idx = at_idx;
      }
    }
    current_target = /** @type {Element} */
    path[path_idx] || event2.target;
    if (current_target === handler_element) return;
    define_property(event2, "currentTarget", {
      configurable: true,
      get() {
        return current_target || owner_document;
      }
    });
    var previous_reaction = active_reaction;
    var previous_effect = active_effect;
    set_active_reaction(null);
    set_active_effect(null);
    try {
      var throw_error;
      var other_errors = [];
      while (current_target !== null) {
        if (current_target === handler_element) break;
        try {
          var delegated2 = current_target[event_symbol]?.[event_name];
          if (delegated2 != null && (!/** @type {any} */
          current_target.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          event2.target === current_target)) {
            delegated2.call(current_target, event2);
          }
        } catch (error) {
          if (throw_error) {
            other_errors.push(error);
          } else {
            throw_error = error;
          }
        }
        if (event2.cancelBubble) {
          if (!was_stopped) {
            event2[propagation_stopped_at] = handler_element;
          }
          break;
        }
        path_idx++;
        current_target = path_idx < path.length ? (
          /** @type {Element} */
          path[path_idx]
        ) : null;
      }
      if (throw_error) {
        for (let error of other_errors) {
          queueMicrotask(() => {
            throw error;
          });
        }
        throw throw_error;
      }
    } finally {
      current_target = null;
      event2[event_symbol] = handler_element;
      delete event2.currentTarget;
      set_active_reaction(previous_reaction);
      set_active_effect(previous_effect);
    }
  }
  const policy = (
    // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
    globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
      /** @param {string} html */
      createHTML: (html2) => {
        return html2;
      }
    })
  );
  function create_trusted_html(html2) {
    return (
      /** @type {string} */
      policy?.createHTML(html2) ?? html2
    );
  }
  function create_fragment_from_html(html2) {
    var elem = create_element("template");
    set_inner_html(elem, create_trusted_html(html2.replaceAll("<!>", "<!---->")));
    return elem.content;
  }
  function assign_nodes(start, end) {
    var effect2 = (
      /** @type {Effect} */
      active_effect
    );
    if (effect2.nodes === null) {
      effect2.nodes = { start, end, a: null, t: null };
    }
  }
  // @__NO_SIDE_EFFECTS__
  function from_html(content, flags2) {
    var is_fragment = (flags2 & TEMPLATE_FRAGMENT) !== 0;
    var node;
    var has_start = !content.startsWith("<!>");
    return () => {
      if (hydrating) {
        assign_nodes(hydrate_node, null);
        return hydrate_node;
      }
      if (node === void 0) {
        node = create_fragment_from_html(has_start ? content : "<!>" + content);
        if (!is_fragment) node = /** @type {TemplateNode} */
        /* @__PURE__ */ get_first_child(node);
      }
      var clone = (
        /** @type {TemplateNode} */
        import_node(node, true)
      );
      if (is_fragment) {
        var start = (
          /** @type {TemplateNode} */
          /* @__PURE__ */ get_first_child(clone)
        );
        var end = (
          /** @type {TemplateNode} */
          get_last_child(clone)
        );
        assign_nodes(start, end);
      } else {
        assign_nodes(clone, clone);
      }
      return clone;
    };
  }
  // @__NO_SIDE_EFFECTS__
  function from_namespace(content, flags2, ns = "svg") {
    var has_start = !content.startsWith("<!>");
    var wrapped = `<${ns}>${has_start ? content : "<!>" + content}</${ns}>`;
    var node;
    return () => {
      if (hydrating) {
        assign_nodes(hydrate_node, null);
        return hydrate_node;
      }
      if (!node) {
        var fragment = (
          /** @type {DocumentFragment} */
          create_fragment_from_html(wrapped)
        );
        var root2 = (
          /** @type {Element} */
          /* @__PURE__ */ get_first_child(fragment)
        );
        {
          node = /** @type {Element} */
          /* @__PURE__ */ get_first_child(root2);
        }
      }
      var clone = (
        /** @type {TemplateNode} */
        import_node(node, true)
      );
      {
        assign_nodes(clone, clone);
      }
      return clone;
    };
  }
  // @__NO_SIDE_EFFECTS__
  function from_svg(content, flags2) {
    return /* @__PURE__ */ from_namespace(content, flags2, "svg");
  }
  function text(value = "") {
    if (!hydrating) {
      var t = create_text(value + "");
      assign_nodes(t, t);
      return t;
    }
    var node = hydrate_node;
    if (node_type(node) !== TEXT_NODE) {
      insert_before(node, node = create_hydration_text());
      set_hydrate_node(node);
    } else {
      merge_text_nodes(
        /** @type {Text} */
        node
      );
    }
    assign_nodes(node, node);
    return node;
  }
  function comment() {
    if (hydrating) {
      assign_nodes(hydrate_node, null);
      return hydrate_node;
    }
    var frag = create_fragment();
    var start = create_comment("");
    var anchor = create_anchor();
    append_child(frag, start);
    append_child(frag, anchor);
    assign_nodes(start, anchor);
    return frag;
  }
  function append(anchor, dom) {
    if (hydrating) {
      var effect2 = (
        /** @type {Effect & { nodes: EffectNodes }} */
        active_effect
      );
      if ((effect2.f & REACTION_RAN) === 0 || effect2.nodes.end === null) {
        effect2.nodes.end = hydrate_node;
      }
      hydrate_next();
      return;
    }
    if (anchor === null) {
      return;
    }
    insert_before(
      anchor,
      /** @type {Node} */
      dom
    );
  }
  var flags = EFFECT_TRANSPARENT | EFFECT_PRESERVED;
  class Boundary {
    /** @type {Boundary | null} */
    parent;
    is_pending = false;
    /**
     * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
     * Inherited from parent boundary, or defaults to identity.
     * @type {(error: unknown) => unknown}
     */
    transform_error;
    /** @type {TemplateNode} */
    #anchor;
    /** @type {TemplateNode | null} */
    #hydrate_open = hydrating ? hydrate_node : null;
    /** @type {BoundaryProps} */
    #props;
    /** @type {((anchor: Node) => void)} */
    #children;
    /** @type {Effect} */
    #effect;
    /** @type {Effect | null} */
    #main_effect = null;
    /** @type {Effect | null} */
    #pending_effect = null;
    /** @type {Effect | null} */
    #failed_effect = null;
    /** @type {DocumentFragment | null} */
    #offscreen_fragment = null;
    /**
     * The number of pending async deriveds/expressions. Public so that `pending()` can
     * create the `effect_pending` source with the current count
     */
    local_pending_count = 0;
    #pending_count_update_queued = false;
    /**
     * User effects created inside this boundary. They will run when the boundary is revealed
     * @type {Effect[]}
     */
    #effects = [];
    /**
     * A source containing the number of pending async deriveds/expressions.
     * Only created if `$effect.pending()` is used inside the boundary,
     * otherwise updating the source results in needless `Batch.ensure()`
     * calls followed by no-op flushes. Created and cleared by `pending()` (outside the class, so
     * that `createSubscriber` is tree-shaken when `$effect.pending()` is unused)
     * @type {Source<number> | null}
     */
    effect_pending = null;
    /**
     * Subscribes the current reaction to `effect_pending`. Created by `pending()` on first use
     * @type {(() => void) | null}
     */
    effect_pending_subscriber = null;
    /**
     * @param {TemplateNode} node
     * @param {BoundaryProps} props
     * @param {((anchor: Node) => void)} children
     * @param {((error: unknown) => unknown) | undefined} [transform_error]
     */
    constructor(node, props, children, transform_error) {
      this.#anchor = node;
      this.#props = props;
      this.#children = (anchor) => {
        var effect2 = (
          /** @type {Effect} */
          active_effect
        );
        effect2.b = this;
        effect2.f |= BOUNDARY_EFFECT;
        children(anchor);
      };
      this.parent = /** @type {Effect} */
      active_effect.b;
      this.transform_error = transform_error ?? this.parent?.transform_error ?? ((e) => e);
      this.#effect = block(() => {
        if (hydrating) {
          const comment_data = read_hydration_instruction(
            /** @type {TemplateNode} */
            this.#hydrate_open
          );
          hydrate_next();
          const server_rendered_failed = comment_data.startsWith(HYDRATION_START_FAILED);
          if (server_rendered_failed) {
            const serialized_error = JSON.parse(comment_data.slice(HYDRATION_START_FAILED.length));
            this.#hydrate_failed_content(serialized_error);
          } else {
            this.#hydrate_resolved_content();
          }
        } else {
          this.#render();
        }
      }, flags);
      if (hydrating) {
        this.#anchor = hydrate_node;
      }
    }
    #hydrate_resolved_content() {
      var was_hydrating = hydrating;
      try {
        this.#main_effect = branch(() => this.#children(this.#anchor));
      } catch (error) {
        if (was_hydrating) set_hydrating(true);
        this.error(error);
      }
    }
    /**
     * @param {unknown} error The deserialized error from the server's hydration comment
     */
    #hydrate_failed_content(error) {
      const failed = this.#props.failed;
      const { reset: reset2, invoke_onerror } = this.#create_reset(error);
      queue_micro_task(invoke_onerror);
      if (!failed) return;
      this.#failed_effect = branch(() => {
        failed(
          this.#anchor,
          () => error,
          () => reset2
        );
      });
    }
    /**
     * Creates the `reset` function for a failed boundary, along with a function
     * that invokes `onerror` with it (if provided)
     * @param {unknown} error
     * @returns {{ reset: () => void, invoke_onerror: () => void }}
     */
    #create_reset(error) {
      var did_reset = false;
      var calling_on_error = false;
      const reset2 = () => {
        if (this.#is_destroyed()) return;
        if (did_reset) {
          svelte_boundary_reset_noop();
          return;
        }
        did_reset = true;
        if (calling_on_error) {
          svelte_boundary_reset_onerror();
        }
        if (this.#failed_effect !== null) {
          pause_effect(this.#failed_effect, () => {
            this.#failed_effect = null;
          });
        }
        this.#run(() => {
          this.#render();
        });
      };
      const invoke_onerror = () => {
        if (this.#is_destroyed()) return;
        try {
          calling_on_error = true;
          this.#props.onerror?.(error, reset2);
          calling_on_error = false;
        } catch (err) {
          invoke_error_boundary(err, this.#effect && this.#effect.parent);
        }
      };
      return { reset: reset2, invoke_onerror };
    }
    #is_destroyed() {
      return (this.#effect.f & (DESTROYED | DESTROYING)) !== 0;
    }
    #hydrate_pending_content() {
      this.#props.pending;
      return;
    }
    #render() {
      try {
        this.local_pending_count = 0;
        this.#main_effect = branch(() => {
          this.#children(this.#anchor);
        });
        const pending = async_mode_flag ? this.#props.pending : void 0;
        var batch = Batch.ensure();
        var fragment;
        if (pending && !this.is_ready(batch)) ;
      } catch (error) {
        this.error(error);
      }
    }
    /**
     * Defer an effect inside a pending boundary until the boundary resolves
     * @param {Effect} effect
     */
    defer_effect(effect2) {
      this.#effects.push(effect2);
    }
    /**
     * @template T
     * @param {() => T} fn
     */
    #run(fn) {
      var previous_effect = active_effect;
      var previous_reaction = active_reaction;
      var previous_ctx = component_context;
      set_active_effect(this.#effect);
      set_active_reaction(this.#effect);
      set_component_context(this.#effect.ctx);
      try {
        Batch.ensure();
        return fn();
      } finally {
        set_active_effect(previous_effect);
        set_active_reaction(previous_reaction);
        set_component_context(previous_ctx);
      }
    }
    /**
     * @param {Batch} batch
     */
    is_ready(batch) {
      return batch.is_boundary_ready(
        /** @type {Effect} */
        this.#main_effect
      );
    }
    reveal() {
      this.is_pending = false;
      if (this.#pending_effect) {
        pause_effect(this.#pending_effect, () => {
          this.#pending_effect = null;
        });
      }
      if (this.#offscreen_fragment) {
        try {
          insert_before(this.#anchor, this.#offscreen_fragment);
          this.#offscreen_fragment = null;
        } finally {
        }
      }
    }
    /**
     * @param {Effect[]} queue
     */
    queue_effects(queue) {
      for (const effect2 of this.#effects) {
        set_signal_status(effect2, DIRTY);
        queue.push(effect2);
      }
      this.#effects.length = 0;
    }
    /**
     * Update the source that powers `$effect.pending()` inside this boundary.
     * Do not call from inside the class
     * @param {1 | -1} d
     */
    update_effect_pending(d) {
      return;
    }
    /** @param {unknown} error */
    error(error) {
      if (error === HYDRATION_ERROR) {
        throw error;
      }
      {
        throw error;
      }
    }
    /**
     * @param {unknown} error
     */
    #handle_error(error) {
      return;
    }
  }
  function set_text(text2, value) {
    var str = value == null ? "" : typeof value === "object" ? `${value}` : value;
    if (str !== /** @type {any} */
    (text2[TEXT_CACHE] ??= get_node_value(text2))) {
      text2[TEXT_CACHE] = str;
      set_node_value(text2, `${str}`);
    }
  }
  function mount(component2, options) {
    return _mount(component2, options);
  }
  function hydrate(component2, options) {
    options.intro = options.intro ?? false;
    const target = options.target;
    const was_hydrating = hydrating;
    const previous_hydrate_node = hydrate_node;
    try {
      var anchor = /* @__PURE__ */ get_first_child(target);
      while (anchor && (node_type(anchor) !== COMMENT_NODE || get_node_value(anchor) !== HYDRATION_START)) {
        anchor = /* @__PURE__ */ get_next_sibling(anchor);
      }
      if (!anchor) {
        throw HYDRATION_ERROR;
      }
      set_hydrating(true);
      set_hydrate_node(
        /** @type {Comment} */
        anchor
      );
      const instance = _mount(component2, { ...options, anchor });
      if (async_mode_flag && current_batch !== null) ;
      set_hydrating(false);
      return (
        /**  @type {Exports} */
        instance
      );
    } catch (error) {
      if (error instanceof Error && error.message.split("\n").some((line) => line.startsWith("https://svelte.dev/e/"))) {
        throw error;
      }
      if (error !== HYDRATION_ERROR) {
        console.warn("Failed to hydrate: ", error);
      }
      if (options.recover === false) {
        hydration_failed();
      }
      clear_text_content(target);
      set_hydrating(false);
      return mount(component2, options);
    } finally {
      set_hydrating(was_hydrating);
      set_hydrate_node(previous_hydrate_node);
    }
  }
  function _mount(Component, options) {
    return _mount_inner(Component, options);
  }
  function _mount_inner(Component, { target, anchor, props = {}, events, context, intro = true, transformError, renderer }) {
    var component2 = void 0;
    var unmount2 = component_root(() => {
      var anchor_node = anchor ?? /** @type {Text} */
      append_child(
        /** @type {Node} */
        target,
        create_anchor()
      );
      new Boundary(
        /** @type {TemplateNode} */
        anchor_node,
        {
          pending: () => {
          }
        },
        (anchor_node2) => {
          push({});
          var ctx = (
            /** @type {ComponentContext} */
            component_context
          );
          if (context) ctx.c = context;
          if (events) {
            props.$$events = events;
          }
          if (hydrating) {
            assign_nodes(
              /** @type {TemplateNode} */
              anchor_node2,
              null
            );
          }
          component2 = Component(anchor_node2, props) || mark_as_component();
          if (hydrating) {
            active_effect.nodes.end = hydrate_node;
            if (hydrate_node === null || node_type(hydrate_node) !== COMMENT_NODE || get_node_value(hydrate_node) !== HYDRATION_END) {
              hydration_mismatch();
              throw HYDRATION_ERROR;
            }
          }
          pop();
        },
        transformError
      );
      var stop_listening = renderer ? null : listen_to_delegated_events(
        /** @type {EventTarget} */
        target
      );
      return () => {
        stop_listening?.();
        if (anchor_node !== anchor) {
          var parent = get_parent_node(
            /** @type {Node} */
            anchor_node
          );
          if (parent) remove_child(
            parent,
            /** @type {ChildNode} */
            anchor_node
          );
        }
      };
    });
    mounted_components.set(component2, unmount2);
    return component2;
  }
  let mounted_components = /* @__PURE__ */ new WeakMap();
  function unmount(component2, options) {
    const fn = mounted_components.get(component2);
    if (fn) {
      mounted_components.delete(component2);
      return fn(options);
    }
    return Promise.resolve();
  }
  class BranchManager {
    /** @type {TemplateNode} */
    anchor;
    /** @type {Map<Batch, Key>} */
    #batches = /* @__PURE__ */ new Map();
    /**
     * Map of keys to effects that are currently rendered in the DOM.
     * These effects are visible and actively part of the document tree.
     * Example:
     * ```
     * {#if condition}
     * 	foo
     * {:else}
     * 	bar
     * {/if}
     * ```
     * Can result in the entries `true->Effect` and `false->Effect`
     * @type {Map<Key, Effect>}
     */
    #onscreen = /* @__PURE__ */ new Map();
    /**
     * Similar to #onscreen with respect to the keys, but contains branches that are not yet
     * in the DOM, because their insertion is deferred.
     * @type {Map<Key, Branch>}
     */
    #offscreen = /* @__PURE__ */ new Map();
    /**
     * Keys of effects that are currently outroing
     * @type {Set<Key>}
     */
    #outroing = /* @__PURE__ */ new Set();
    /**
     * Whether to pause (i.e. outro) on change, or destroy immediately.
     * This is necessary for `<svelte:element>`
     */
    #transition = true;
    /**
     * The renderer that was active when this BranchManager was created.
     * Needed so that #commit can push the correct renderer when doing DOM operations
     * outside of an effect context (e.g. as a batch commit callback).
     * @type {Renderer | null}
     */
    #renderer = null;
    /**
     * @param {TemplateNode} anchor
     * @param {boolean} transition
     */
    constructor(anchor, transition = true) {
      this.anchor = anchor;
      this.#transition = transition;
      this.#renderer = current_renderer;
    }
    /**
     * @param {Batch} batch
     */
    #commit = (batch) => {
      if (!this.#batches.has(batch)) return;
      try {
        var key2 = (
          /** @type {Key} */
          this.#batches.get(batch)
        );
        var onscreen = this.#onscreen.get(key2);
        if (onscreen) {
          resume_effect(onscreen);
          this.#outroing.delete(key2);
        } else {
          var offscreen = this.#offscreen.get(key2);
          if (offscreen) {
            resume_effect(offscreen.effect);
            this.#onscreen.set(key2, offscreen.effect);
            this.#offscreen.delete(key2);
            if (DEV) ;
            remove_node(
              /** @type {ChildNode} */
              get_last_child(offscreen.fragment)
            );
            insert_before(this.anchor, offscreen.fragment);
            onscreen = offscreen.effect;
            onscreen.f &= ~EFFECT_OFFSCREEN;
          }
        }
        this.#discard(batch);
        for (const [k, effect2] of this.#onscreen) {
          if (k === key2 || this.#outroing.has(k)) continue;
          const on_destroy = () => {
            const keys = Array.from(this.#batches.values());
            if (keys.includes(k)) {
              var fragment = create_fragment();
              move_effect(effect2, fragment);
              append_child(fragment, create_anchor());
              this.#offscreen.set(k, { effect: effect2, fragment });
            } else {
              destroy_effect(effect2);
            }
            this.#outroing.delete(k);
            this.#onscreen.delete(k);
          };
          if (this.#transition || !onscreen) {
            this.#outroing.add(k);
            pause_effect(effect2, on_destroy, false);
          } else {
            on_destroy();
          }
        }
      } finally {
      }
    };
    /**
     * @param {Batch} batch
     */
    #discard = (batch) => {
      for (const b of this.#batches.keys()) {
        if (b === batch || !b.linked) this.#batches.delete(b);
      }
      const keys = Array.from(this.#batches.values());
      for (const [k, branch2] of this.#offscreen) {
        if (!keys.includes(k)) {
          destroy_effect(branch2.effect);
          this.#offscreen.delete(k);
        }
      }
    };
    /**
     *
     * @param {any} key
     * @param {null | ((target: TemplateNode) => void)} fn
     */
    ensure(key2, fn) {
      var batch = (
        /** @type {Batch} */
        current_batch
      );
      var defer = should_defer_append();
      if (fn && !this.#onscreen.has(key2) && !this.#offscreen.has(key2)) {
        if (defer) {
          var fragment = create_fragment();
          var target = create_anchor();
          append_child(fragment, target);
          var effect2 = branch(() => fn(target));
          effect2.f |= EFFECT_OFFSCREEN;
          batch.unskip_new_effect(effect2);
          this.#offscreen.set(key2, { effect: effect2, fragment });
        } else {
          this.#onscreen.set(
            key2,
            branch(() => fn(this.anchor))
          );
        }
      }
      this.#batches.set(batch, key2);
      if (defer) {
        for (const [k, effect3] of this.#onscreen) {
          if (k === key2) {
            batch.unskip_effect(effect3);
          } else {
            batch.skip_effect(effect3);
          }
        }
        for (const [k, branch2] of this.#offscreen) {
          if (k === key2) {
            batch.unskip_effect(branch2.effect);
          } else {
            batch.skip_effect(branch2.effect);
          }
        }
        batch.oncommit(this.#commit);
        batch.ondiscard(this.#discard);
      } else {
        if (hydrating) {
          this.anchor = hydrate_node;
        }
        this.#commit(batch);
      }
    }
  }
  function snippet(node, get_snippet, ...args) {
    var branches = new BranchManager(node);
    block(() => {
      const snippet2 = get_snippet() ?? null;
      branches.ensure(snippet2, snippet2 && ((anchor) => snippet2(anchor, ...args)));
    }, EFFECT_TRANSPARENT);
  }
  function onMount(fn) {
    if (component_context === null) {
      lifecycle_outside_component();
    }
    {
      user_effect(() => {
        const cleanup = untrack(fn);
        if (typeof cleanup === "function") return (
          /** @type {() => void} */
          cleanup
        );
      });
    }
  }
  function if_block(node, fn, elseif = false) {
    var marker;
    if (hydrating) {
      marker = hydrate_node;
      hydrate_next();
    }
    var branches = new BranchManager(node);
    var flags2 = elseif ? EFFECT_TRANSPARENT : 0;
    function update_branch(key2, fn2) {
      if (hydrating) {
        var data = read_hydration_instruction(
          /** @type {TemplateNode} */
          marker
        );
        if (key2 !== parseInt(data.substring(1))) {
          var anchor = skip_nodes();
          set_hydrate_node(anchor);
          branches.anchor = anchor;
          set_hydrating(false);
          branches.ensure(key2, fn2);
          set_hydrating(true);
          return;
        }
      }
      branches.ensure(key2, fn2);
    }
    block(() => {
      var has_branch = false;
      fn((fn2, key2 = 0) => {
        has_branch = true;
        update_branch(key2, fn2);
      });
      if (!has_branch) {
        update_branch(-1, null);
      }
    }, flags2);
  }
  const NAN = /* @__PURE__ */ Symbol("NaN");
  function key(node, get_key, render_fn) {
    if (hydrating) {
      hydrate_next();
    }
    var branches = new BranchManager(node);
    block(() => {
      var key2 = get_key();
      if (key2 !== key2) {
        key2 = /** @type {any} */
        NAN;
      }
      branches.ensure(key2, render_fn);
    });
  }
  function r(e) {
    var t, f, n = "";
    if ("string" == typeof e || "number" == typeof e) n += e;
    else if ("object" == typeof e) if (Array.isArray(e)) {
      var o = e.length;
      for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
    } else for (f in e) e[f] && (n && (n += " "), n += f);
    return n;
  }
  function clsx$1() {
    for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
    return n;
  }
  function clsx(value) {
    if (typeof value === "object") {
      return clsx$1(value);
    } else {
      return value ?? "";
    }
  }
  const whitespace = [..." 	\n\r\f \v\uFEFF"];
  function to_class(value, hash, directives) {
    var classname = value == null ? "" : "" + value;
    if (directives) {
      for (var key2 of Object.keys(directives)) {
        if (directives[key2]) {
          classname = classname ? classname + " " + key2 : key2;
        } else if (classname.length) {
          var len = key2.length;
          var a = 0;
          while ((a = classname.indexOf(key2, a)) >= 0) {
            var b = a + len;
            if ((a === 0 || whitespace.includes(classname[a - 1])) && (b === classname.length || whitespace.includes(classname[b]))) {
              classname = (a === 0 ? "" : classname.substring(0, a)) + classname.substring(b + 1);
            } else {
              a = b;
            }
          }
        }
      }
    }
    return classname === "" ? null : classname;
  }
  function append_styles(styles, important = false) {
    var separator = important ? " !important;" : ";";
    var css2 = "";
    for (var key2 of Object.keys(styles)) {
      var value = styles[key2];
      if (value != null && value !== "") {
        css2 += " " + key2 + ": " + value + separator;
      }
    }
    return css2;
  }
  function to_css_name(name) {
    if (name[0] !== "-" || name[1] !== "-") {
      return name.toLowerCase();
    }
    return name;
  }
  function to_style(value, styles) {
    if (styles) {
      var new_style = "";
      var normal_styles;
      var important_styles;
      if (Array.isArray(styles)) {
        normal_styles = styles[0];
        important_styles = styles[1];
      } else {
        normal_styles = styles;
      }
      if (value) {
        value = String(value).replaceAll(/\/\*.*?\*\//g, "").trim();
        var in_str = false;
        var in_apo = 0;
        var in_comment = false;
        var reserved_names = [];
        if (normal_styles) {
          reserved_names.push(...Object.keys(normal_styles).map(to_css_name));
        }
        if (important_styles) {
          reserved_names.push(...Object.keys(important_styles).map(to_css_name));
        }
        var start_index = 0;
        var name_index = -1;
        const len = value.length;
        for (var i = 0; i < len; i++) {
          var c = value[i];
          if (in_comment) {
            if (c === "/" && value[i - 1] === "*") {
              in_comment = false;
            }
          } else if (in_str) {
            if (in_str === c) {
              in_str = false;
            }
          } else if (c === "/" && value[i + 1] === "*") {
            in_comment = true;
          } else if (c === '"' || c === "'") {
            in_str = c;
          } else if (c === "(") {
            in_apo++;
          } else if (c === ")") {
            in_apo--;
          }
          if (!in_comment && in_str === false && in_apo === 0) {
            if (c === ":" && name_index === -1) {
              name_index = i;
            } else if (c === ";" || i === len - 1) {
              if (name_index !== -1) {
                var name = to_css_name(value.substring(start_index, name_index).trim());
                if (!reserved_names.includes(name)) {
                  if (c !== ";") {
                    i++;
                  }
                  var property = value.substring(start_index, i).trim();
                  new_style += " " + property + ";";
                }
              }
              start_index = i + 1;
              name_index = -1;
            }
          }
        }
      }
      if (normal_styles) {
        new_style += append_styles(normal_styles);
      }
      if (important_styles) {
        new_style += append_styles(important_styles, true);
      }
      new_style = new_style.trim();
      return new_style === "" ? null : new_style;
    }
    return value == null ? null : String(value);
  }
  function html(node, get_value, is_controlled = false, svg = false, mathml = false, skip_warning = false, location2) {
    var anchor = node;
    var value = "";
    if (is_controlled) {
      var parent_node = (
        /** @type {Element} */
        node
      );
      if (hydrating) {
        anchor = set_hydrate_node(/* @__PURE__ */ get_first_child(parent_node));
      }
    }
    template_effect(() => {
      var effect2 = (
        /** @type {Effect} */
        active_effect
      );
      if (value === (value = get_value() ?? "")) {
        if (hydrating) hydrate_next();
        return;
      }
      if (is_controlled && !hydrating) {
        effect2.nodes = null;
        set_inner_html(
          parent_node,
          /** @type {string} */
          value
        );
        if (value !== "") {
          assign_nodes(
            /** @type {TemplateNode} */
            /* @__PURE__ */ get_first_child(parent_node),
            /** @type {TemplateNode} */
            get_last_child(parent_node)
          );
        }
        return;
      }
      if (effect2.nodes !== null) {
        remove_effect_dom(
          effect2.nodes.start,
          /** @type {TemplateNode} */
          effect2.nodes.end
        );
        effect2.nodes = null;
      }
      if (value === "") return;
      if (hydrating) {
        get_node_value(hydrate_node);
        var next2 = hydrate_next();
        var last = next2;
        while (next2 !== null && (node_type(next2) !== COMMENT_NODE || get_node_value(next2) !== "")) {
          last = next2;
          next2 = /* @__PURE__ */ get_next_sibling(next2);
        }
        if (next2 === null) {
          hydration_mismatch();
          throw HYDRATION_ERROR;
        }
        assign_nodes(hydrate_node, last);
        anchor = set_hydrate_node(next2);
        return;
      }
      var ns = svg ? NAMESPACE_SVG : mathml ? NAMESPACE_MATHML : void 0;
      var wrapper = (
        /** @type {HTMLTemplateElement | SVGElement | MathMLElement} */
        create_element(svg ? "svg" : mathml ? "math" : "template", ns)
      );
      set_inner_html(
        wrapper,
        /** @type {any} */
        value
      );
      var node2 = svg || mathml ? wrapper : (
        /** @type {HTMLTemplateElement} */
        wrapper.content
      );
      assign_nodes(
        /** @type {TemplateNode} */
        /* @__PURE__ */ get_first_child(node2),
        /** @type {TemplateNode} */
        get_last_child(node2)
      );
      if (svg || mathml) {
        while (/* @__PURE__ */ get_first_child(node2)) {
          insert_before(
            anchor,
            /** @type {TemplateNode} */
            /* @__PURE__ */ get_first_child(node2)
          );
        }
      } else {
        insert_before(anchor, node2);
      }
    });
  }
  function component(node, get_component, render_fn) {
    var hydration_start_node;
    if (hydrating) {
      hydration_start_node = hydrate_node;
      hydrate_next();
    }
    var branches = new BranchManager(node);
    block(() => {
      var component2 = get_component() ?? null;
      if (hydrating) {
        var data = read_hydration_instruction(
          /** @type {TemplateNode} */
          hydration_start_node
        );
        var server_had_component = data === HYDRATION_START;
        var client_has_component = component2 !== null;
        if (server_had_component !== client_has_component) {
          var anchor = skip_nodes();
          set_hydrate_node(anchor);
          branches.anchor = anchor;
          set_hydrating(false);
          branches.ensure(component2, component2 && ((target) => render_fn(target, component2)));
          set_hydrating(true);
          return;
        }
      }
      branches.ensure(component2, component2 && ((target) => render_fn(target, component2)));
    }, EFFECT_TRANSPARENT);
  }
  function attach(node, get_fn) {
    var fn = void 0;
    var e;
    managed(() => {
      if (fn !== (fn = get_fn())) {
        if (e) {
          destroy_effect(e);
          e = null;
        }
        if (fn) {
          e = branch(() => {
            effect(() => (
              /** @type {(node: Element) => void} */
              fn(node)
            ));
          });
        }
      }
    });
  }
  function set_class(dom, is_html, value, hash, prev_classes, next_classes) {
    var prev = (
      /** @type {any} */
      dom[CLASS_CACHE]
    );
    if (hydrating || prev !== value || prev === void 0 || // for edge case of `class={undefined}`
    // custom renderers only deal in attributes, so rather than toggling individual classes
    // (which would mean editing the `class` attribute), always set the whole thing
    custom_renderers_flag) {
      var next_class_name = to_class(value, hash, next_classes);
      if (!hydrating || next_class_name !== get_attribute(dom, "class")) {
        if (next_class_name == null) {
          remove_attribute(dom, "class");
        } else if (is_html) {
          dom.className = next_class_name;
        } else {
          set_attribute$1(dom, "class", next_class_name);
        }
      }
      dom[CLASS_CACHE] = value;
    } else if (next_classes && prev_classes !== next_classes) {
      for (var key2 in next_classes) {
        var is_present = !!next_classes[key2];
        if (prev_classes == null || is_present !== !!prev_classes[key2]) {
          class_list_toggle(
            /** @type {HTMLElement} */
            dom,
            key2,
            is_present
          );
        }
      }
    }
    return next_classes;
  }
  function update_styles(dom, prev = {}, next2, priority) {
    for (var key2 in next2) {
      var value = next2[key2];
      if (prev[key2] !== value) {
        if (next2[key2] == null) {
          style_remove_property(
            /** @type {HTMLElement} */
            dom,
            key2
          );
        } else {
          style_set_property(
            /** @type {HTMLElement} */
            dom,
            key2,
            value,
            priority
          );
        }
      }
    }
  }
  function set_style(dom, value, prev_styles, next_styles) {
    var prev = (
      /** @type {any} */
      dom[STYLE_CACHE]
    );
    if (hydrating || prev !== value || custom_renderers_flag) {
      var next_style_attr = to_style(value, next_styles);
      if (!hydrating || next_style_attr !== get_attribute(dom, "style")) {
        if (next_style_attr == null) {
          remove_attribute(dom, "style");
        } else {
          set_css_text(
            /** @type {HTMLElement} */
            dom,
            next_style_attr
          );
        }
      }
      dom[STYLE_CACHE] = value;
    } else if (next_styles) {
      if (Array.isArray(next_styles)) {
        update_styles(dom, prev_styles?.[0], next_styles[0]);
        update_styles(dom, prev_styles?.[1], next_styles[1], "important");
      } else {
        update_styles(dom, prev_styles, next_styles);
      }
    }
    return next_styles;
  }
  function set_selected(option, selected) {
    if (selected) {
      if (!has_attribute(option, "selected")) {
        set_attribute$1(option, "selected", "");
      }
    } else {
      remove_attribute(option, "selected");
    }
  }
  function set_default_select_value(select, value) {
    var mounting = !("__defaultValue" in select);
    if (!mounting && select.__defaultValue === value) return;
    select.__defaultValue = value;
    apply_default_select_value(select, !mounting || "__value" in select);
  }
  function apply_default_select_value(select, preserve) {
    var value = select.__defaultValue;
    var multiple = select.multiple;
    var values = multiple ? value ?? [] : null;
    if (multiple && !is_array(values)) return;
    var index = select.selectedIndex;
    var selected = preserve && multiple ? new Set(select.selectedOptions) : null;
    for (var option of select.options) {
      var option_value = get_option_value(option);
      set_selected(
        option,
        multiple ? (
          /** @type {any[]} */
          values.includes(option_value)
        ) : is(option_value, value)
      );
    }
    if (!preserve) return;
    if (selected !== null) {
      for (option of select.options) {
        var was_selected = selected.has(option);
        if (option.selected !== was_selected) option.selected = was_selected;
      }
    } else if (select.selectedIndex !== index) {
      select.selectedIndex = index;
    }
  }
  function select_option(select, value, mounting = false) {
    if (select.multiple) {
      if (value == void 0) {
        return;
      }
      if (!is_array(value)) {
        return select_multiple_invalid_value();
      }
      for (var option of select.options) {
        option.selected = value.includes(get_option_value(option));
      }
      return;
    }
    for (option of select.options) {
      var option_value = get_option_value(option);
      if (is(option_value, value)) {
        option.selected = true;
        return;
      }
    }
    if (!mounting || value !== void 0) {
      select.selectedIndex = -1;
    }
  }
  function init_select(select) {
    var observer = new MutationObserver((entries) => {
      if (entries.every(is_selectedcontent_mutation)) return;
      if ("__defaultValue" in select) {
        apply_default_select_value(select, false);
      }
      if ("__value" in select) {
        select_option(select, select.__value);
      }
    });
    observer.observe(select, {
      // Listen to option element changes
      childList: true,
      subtree: true,
      // because of <optgroup>
      // Listen to option element value attribute changes
      // (doesn't get notified of select value changes,
      // because that property is not reflected as an attribute)
      attributes: true,
      attributeFilter: ["value"]
    });
    teardown(() => {
      observer.disconnect();
    });
  }
  function get_option_value(option) {
    if ("__value" in option) {
      return option.__value;
    } else {
      return option.value;
    }
  }
  function is_selectedcontent_mutation(entry) {
    if (
      /** @type {Element} */
      entry.target.closest("selectedcontent") !== null
    ) {
      return true;
    }
    if (entry.type === "childList") {
      var nodes = [...entry.addedNodes, ...entry.removedNodes];
      return nodes.length > 0 && nodes.every((node) => node.nodeName === "SELECTEDCONTENT");
    }
    return false;
  }
  const CLASS = /* @__PURE__ */ Symbol("class");
  const STYLE = /* @__PURE__ */ Symbol("style");
  const IS_CUSTOM_ELEMENT = /* @__PURE__ */ Symbol("is custom element");
  const IS_HTML = /* @__PURE__ */ Symbol("is html");
  const LINK_TAG = IS_XHTML ? "link" : "LINK";
  const INPUT_TAG = IS_XHTML ? "input" : "INPUT";
  const OPTION_TAG = IS_XHTML ? "option" : "OPTION";
  const SELECT_TAG = IS_XHTML ? "select" : "SELECT";
  function remove_input_defaults(input) {
    if (!hydrating) return;
    var already_removed = false;
    var remove_defaults = () => {
      if (already_removed) return;
      already_removed = true;
      if (has_attribute(input, "value")) {
        var value = input.value;
        set_attribute(input, "value", null);
        input.value = value;
      }
      if (has_attribute(input, "checked")) {
        var checked = input.checked;
        set_attribute(input, "checked", null);
        input.checked = checked;
      }
    };
    input[FORM_RESET_HANDLER] = remove_defaults;
    queue_micro_task(remove_defaults);
    add_form_reset_listener();
  }
  function set_value(element, value) {
    var attributes = get_attributes(element);
    if (attributes.value === (attributes.value = // treat null and undefined the same for the initial value
    value ?? void 0) || // Only skip when `value` is a string (e.g. `<input>` / `<textarea>`): numeric
    // getters like `progress.value` and `meter.value` return a clamped number (or `0`
    // when unset), so `element.value === value` can match even when the underlying
    // attribute is stale or missing.
    typeof value === "string" && /** @type {any} */
    element.value === value) {
      return;
    }
    set_element_value(element, value);
  }
  function set_attribute(element, attribute, value, skip_warning) {
    var attributes = get_attributes(element);
    if (hydrating) {
      attributes[attribute] = get_attribute(element, attribute);
      if (attribute === "src" || attribute === "srcset" || attribute === "href" && node_name(element) === LINK_TAG) {
        return;
      }
    }
    var previous = attributes[attribute];
    if (previous === (attributes[attribute] = value)) return;
    if (value == null) {
      remove_attribute(element, attribute);
    } else if (typeof value !== "string" && get_setters(element).has(attribute)) {
      element[attribute] = value;
    } else if (
      // while hydrating, skip a number or boolean whose string the server already rendered
      !(hydrating && (typeof value === "number" || typeof value === "boolean") && previous === String(value))
    ) {
      set_attribute$1(element, attribute, value);
    }
  }
  function set_attributes(element, prev, next2, css_hash, should_remove_defaults = false, skip_warning = false) {
    if (hydrating && should_remove_defaults && node_name(element) === INPUT_TAG) {
      if (!("defaultValue" in next2 || "defaultChecked" in next2)) {
        remove_input_defaults(
          /** @type {HTMLInputElement} */
          element
        );
      }
    }
    var attributes = get_attributes(element);
    var is_custom_element = attributes[IS_CUSTOM_ELEMENT];
    var preserve_attribute_case = !attributes[IS_HTML];
    let is_hydrating_custom_element = hydrating && is_custom_element;
    if (is_hydrating_custom_element) {
      set_hydrating(false);
    }
    var current = prev || {};
    var is_option_element = node_name(element) === OPTION_TAG;
    var is_select_element = node_name(element) === SELECT_TAG;
    try {
      for (var key2 in prev) {
        if (!(key2 in next2) && key2[0] + key2[1] !== "$$") {
          next2[key2] = null;
        }
      }
      if (next2.class) {
        next2.class = clsx(next2.class);
      } else if (css_hash || next2[CLASS]) {
        next2.class = null;
      }
      if (next2[STYLE]) {
        next2.style ??= null;
      }
      var setters = get_setters(element);
      if (
        // the following logic only makes sense in a DOM environment
        current_renderer == null && node_name(element) === INPUT_TAG && "type" in next2 && ("value" in next2 || "__value" in next2)
      ) {
        var type = next2.type;
        if (type !== current.type || type === void 0 && element.hasAttribute("type")) {
          current.type = type;
          set_attribute(element, "type", type, skip_warning);
        }
      }
      for (const key3 in next2) {
        let value = next2[key3];
        if (is_option_element && key3 === "value" && value == null) {
          element.value = element.__value = "";
          current[key3] = value;
          continue;
        }
        if (key3 === "class") {
          var is_html = current_renderer == null && element.namespaceURI === NAMESPACE_HTML;
          set_class(element, is_html, value, css_hash, prev?.[CLASS], next2[CLASS]);
          current[key3] = value;
          current[CLASS] = next2[CLASS];
          continue;
        }
        if (key3 === "style") {
          set_style(element, value, prev?.[STYLE], next2[STYLE]);
          current[key3] = value;
          current[STYLE] = next2[STYLE];
          continue;
        }
        var prev_value = current[key3];
        if (value === prev_value && !(value === void 0 && has_attribute(element, key3))) {
          continue;
        }
        current[key3] = value;
        var prefix = key3[0] + key3[1];
        if (prefix === "$$") continue;
        if (prefix !== "on" && key3.length > 2 && prefix.toLowerCase() === "on") continue;
        if (prefix === "on") {
          const opts = {};
          const event_handle_key = "$$" + key3;
          let event_name = key3.slice(2);
          var is_delegated = current_renderer == null && can_delegate_event(event_name);
          if (is_capture_event(event_name)) {
            event_name = event_name.slice(0, -7);
            opts.capture = true;
          }
          if (!is_delegated && prev_value) {
            if (value != null) continue;
            remove_event_listener(element, event_name, current[event_handle_key], opts);
            current[event_handle_key] = null;
          }
          if (is_delegated) {
            delegated(event_name, element, value);
            delegate([event_name]);
          } else if (value != null) {
            let handle = function(...args) {
              current[key3].apply(this, args);
            };
            current[event_handle_key] = create_event(event_name, element, handle, opts);
          }
        } else if (key3 === "style") {
          set_attribute(element, key3, value);
        } else if (key3 === "autofocus") {
          if (current_renderer == null) {
            autofocus(
              /** @type {HTMLElement} */
              element,
              Boolean(value)
            );
          }
        } else if (!is_custom_element && (key3 === "__value" || key3 === "value" && value != null)) {
          element.__value = value;
          if (prev_value == null || current_renderer != null || // Only skip when `value` is a string (see `set_value` for why numeric getters
          // like `progress.value` and `meter.value` cannot use this shortcut)
          typeof value !== "string" || // @ts-ignore
          element.value !== value) {
            set_element_value(element, value);
          }
        } else if (key3 === "selected" && is_option_element) {
          set_selected(
            /** @type {HTMLOptionElement} */
            element,
            value
          );
        } else {
          var name = key3;
          if (!preserve_attribute_case) {
            name = normalize_attribute(name);
          }
          var is_default = name === "defaultValue" || name === "defaultChecked";
          if (is_select_element && name === "defaultValue") continue;
          if (value == null && !is_custom_element && !is_default) {
            attributes[key3] = null;
            if ((name === "value" || name === "checked") && current_renderer == null) {
              let input = (
                /** @type {HTMLInputElement} */
                element
              );
              const use_default = prev === void 0;
              if (name === "value") {
                let previous = input.defaultValue;
                remove_attribute(input, name);
                set_element_default_value(input, previous);
                set_element_value(input, input.__value = use_default ? previous : null);
              } else {
                let previous = input.defaultChecked;
                remove_attribute(input, name);
                set_element_default_checked(input, previous);
                set_element_checked(input, use_default ? previous : false);
              }
            } else {
              remove_attribute(element, key3);
              if (name === "value") {
                element.__value = null;
              }
            }
          } else if (is_default && current_renderer != null) ;
          else if (is_default || (is_custom_element || typeof value !== "string") && setters.has(name)) {
            element[name] = value;
            if (name in attributes) attributes[name] = UNINITIALIZED;
          } else if (current_renderer != null || typeof value !== "function") {
            set_attribute(element, name, value, skip_warning);
          }
        }
      }
    } finally {
      if (is_hydrating_custom_element) {
        set_hydrating(true);
      }
    }
    return current;
  }
  function attribute_effect(element, fn, sync = [], async = [], blockers = [], css_hash, should_remove_defaults = false, skip_warning = false) {
    flatten(blockers, sync, async, (values) => {
      var prev = void 0;
      var effects = {};
      var is_select = node_name(element) === SELECT_TAG;
      var inited = false;
      managed(() => {
        var next2 = fn(...values.map(get$1));
        var current = set_attributes(
          element,
          prev,
          next2,
          css_hash,
          should_remove_defaults,
          skip_warning
        );
        if (inited && is_select) {
          var select2 = (
            /** @type {HTMLSelectElement} */
            element
          );
          if ("defaultValue" in next2) {
            set_default_select_value(select2, next2.defaultValue);
          }
          if ("value" in next2) {
            select_option(select2, next2.value);
          }
        }
        for (let symbol of Object.getOwnPropertySymbols(effects)) {
          if (!next2[symbol]) destroy_effect(effects[symbol]);
        }
        for (let symbol of Object.getOwnPropertySymbols(next2)) {
          var n = next2[symbol];
          if (symbol.description === ATTACHMENT_KEY && (!prev || n !== prev[symbol])) {
            if (effects[symbol]) destroy_effect(effects[symbol]);
            effects[symbol] = branch(() => attach(element, () => n));
          }
          current[symbol] = n;
        }
        prev = current;
      });
      if (is_select) {
        var select = (
          /** @type {HTMLSelectElement} */
          element
        );
        effect(() => {
          var attrs = (
            /** @type {Record<string | symbol, any>} */
            prev
          );
          if ("defaultValue" in attrs) {
            set_default_select_value(select, attrs.defaultValue);
          }
          select_option(select, attrs.value, true);
          init_select(select);
        });
      }
      inited = true;
    });
  }
  function get_attributes(element) {
    return (
      /** @type {Record<string | symbol, unknown>} **/
      /** @type {any} */
      element[ATTRIBUTES_CACHE] ??= {
        [IS_CUSTOM_ELEMENT]: node_name(element).includes("-"),
        [IS_HTML]: element.namespaceURI === NAMESPACE_HTML
      }
    );
  }
  var setters_cache = /* @__PURE__ */ new Map();
  function get_setters(element) {
    var is2 = get_attribute(element, "is");
    var cache_key = is2 || node_name(element);
    var setters = setters_cache.get(cache_key);
    if (setters) return setters;
    setters = /* @__PURE__ */ new Set();
    if (!customElements || !(is2 || cache_key.includes("-")) || customElements.get(is2 || cache_key.toLowerCase())) {
      setters_cache.set(cache_key, setters);
    }
    var descriptors;
    var proto = element;
    var element_proto = Element.prototype;
    while (element_proto !== proto) {
      descriptors = get_descriptors(proto);
      for (var key2 in descriptors) {
        if (descriptors[key2].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
        key2 !== "innerHTML" && key2 !== "textContent" && key2 !== "innerText") {
          setters.add(key2);
        }
      }
      proto = get_prototype_of(proto);
    }
    return setters;
  }
  function bind_value(input, get2, set2 = get2) {
    var batches = /* @__PURE__ */ new WeakSet();
    listen_to_event_and_reset_event(input, "input", async (is_reset) => {
      var value = is_reset ? input.defaultValue : input.value;
      value = is_numberlike_input(input) ? to_number(value) : value;
      set2(value);
      if (current_batch !== null) {
        batches.add(current_batch);
      }
      await tick();
      if (value !== (value = get2())) {
        var start = input.selectionStart;
        var end = input.selectionEnd;
        var length = input.value.length;
        input.value = value ?? "";
        if (end !== null) {
          var new_length = input.value.length;
          if (start === end && end === length && new_length > length) {
            input.selectionStart = new_length;
            input.selectionEnd = new_length;
          } else {
            input.selectionStart = start;
            input.selectionEnd = Math.min(end, new_length);
          }
        }
      }
    });
    if (
      // If we are hydrating and the value has since changed,
      // then use the updated value from the input instead.
      hydrating && input.defaultValue !== input.value || // If defaultValue is set, then value == defaultValue
      // TODO Svelte 6: remove input.value check and set to empty string?
      untrack(get2) == null && input.value
    ) {
      set2(is_numberlike_input(input) ? to_number(input.value) : input.value);
      if (current_batch !== null) {
        batches.add(current_batch);
      }
    }
    render_effect(() => {
      var value = get2();
      if (input === document.activeElement) {
        if (batches.has(
          /** @type {Batch} */
          view_batch
        )) {
          return;
        }
      }
      if (is_numberlike_input(input) && value === to_number(input.value)) {
        return;
      }
      if (input.type === "date" && !value && !input.value) {
        return;
      }
      if (value !== input.value) {
        input.value = value ?? "";
      }
    });
  }
  function is_numberlike_input(input) {
    var type = input.type;
    return type === "number" || type === "range";
  }
  function to_number(value) {
    return value === "" ? null : +value;
  }
  function is_bound_this(bound_value, element_or_component) {
    return bound_value === element_or_component || bound_value?.[STATE_SYMBOL] === element_or_component;
  }
  function bind_this(element_or_component = mark_as_component(), update, get_value, get_parts) {
    var component_effect = (
      /** @type {ComponentContext} */
      component_context.r
    );
    var parent = (
      /** @type {Effect} */
      active_effect
    );
    effect(() => {
      var old_parts;
      var parts;
      render_effect(() => {
        old_parts = parts;
        parts = [];
        untrack(() => {
          if (!is_bound_this(get_value(...parts), element_or_component)) {
            update(element_or_component, ...parts);
            if (old_parts && is_bound_this(get_value(...old_parts), element_or_component)) {
              update(null, ...old_parts);
            }
          }
        });
      });
      return () => {
        let p = parent;
        while (p !== component_effect && p.parent !== null && p.parent.f & DESTROYING) {
          p = p.parent;
        }
        const teardown2 = () => {
          if (parts && is_bound_this(get_value(...parts), element_or_component)) {
            update(null, ...parts);
          }
        };
        const original_teardown = p.teardown;
        p.teardown = () => {
          teardown2();
          original_teardown?.();
        };
      };
    });
    return element_or_component;
  }
  let IS_UNMOUNTED = /* @__PURE__ */ Symbol("unmounted");
  function store_get(store2, store_name, stores) {
    const entry = stores[store_name] ??= {
      store: null,
      source: /* @__PURE__ */ mutable_source(void 0),
      unsubscribe: noop
    };
    if (entry.store !== store2 && !(IS_UNMOUNTED in stores)) {
      entry.unsubscribe();
      entry.store = store2 ?? null;
      if (store2 == null) {
        entry.source.v = void 0;
        entry.unsubscribe = noop;
      } else {
        var is_synchronous_callback = true;
        entry.unsubscribe = subscribe_to_store(store2, (v) => {
          if (is_synchronous_callback) {
            entry.source.v = v;
          } else {
            set(entry.source, v);
          }
        });
        is_synchronous_callback = false;
      }
    }
    if (store2 && IS_UNMOUNTED in stores) {
      return get(store2);
    }
    return get$1(entry.source);
  }
  function setup_stores() {
    const stores = {};
    function cleanup() {
      teardown(() => {
        for (var store_name in stores) {
          const ref = stores[store_name];
          ref.unsubscribe();
        }
        define_property(stores, IS_UNMOUNTED, {
          enumerable: false,
          value: true
        });
      });
    }
    return [stores, cleanup];
  }
  const rest_props_handler = {
    get(target, key2) {
      if (target.exclude.has(key2)) return;
      return target.props[key2];
    },
    set(target, key2) {
      return false;
    },
    getOwnPropertyDescriptor(target, key2) {
      if (target.exclude.has(key2)) return;
      if (key2 in target.props) {
        return {
          enumerable: true,
          configurable: true,
          value: target.props[key2]
        };
      }
    },
    has(target, key2) {
      if (target.exclude.has(key2)) return false;
      return key2 in target.props;
    },
    ownKeys(target) {
      return Reflect.ownKeys(target.props).filter((key2) => !target.exclude.has(key2));
    }
  };
  // @__NO_SIDE_EFFECTS__
  function rest_props(props, exclude, name) {
    return new Proxy({ props, exclude }, rest_props_handler);
  }
  function prop(props, key2, flags2, fallback) {
    var fallback_value = (
      /** @type {V} */
      fallback
    );
    var fallback_dirty = true;
    var get_fallback = () => {
      if (fallback_dirty) {
        fallback_dirty = false;
        fallback_value = /** @type {V} */
        fallback;
      }
      return fallback_value;
    };
    var initial_value;
    {
      initial_value = /** @type {V} */
      props[key2];
    }
    if (initial_value === void 0 && fallback !== void 0) {
      initial_value = get_fallback();
    }
    var getter;
    {
      getter = () => {
        var value = (
          /** @type {V} */
          props[key2]
        );
        if (value === void 0) return get_fallback();
        fallback_dirty = true;
        return value;
      };
    }
    var overridden = false;
    var d = /* @__PURE__ */ derived(() => {
      overridden = false;
      return getter();
    });
    var parent_effect = (
      /** @type {Effect} */
      active_effect
    );
    return (
      /** @type {() => V} */
      (function(value, mutation) {
        if (arguments.length > 0) {
          const new_value = mutation ? get$1(d) : value;
          set(d, new_value);
          overridden = true;
          if (fallback_value !== void 0) {
            fallback_value = new_value;
          }
          return value;
        }
        if (is_destroying_effect && overridden || (parent_effect.f & DESTROYED) !== 0) {
          return d.v;
        }
        return get$1(d);
      })
    );
  }
  function createClassComponent(options) {
    return new Svelte4Component(options);
  }
  class Svelte4Component {
    /** @type {any} */
    #events;
    /** @type {Record<string, any>} */
    #instance;
    /**
     * @param {ComponentConstructorOptions & {
     *  component: any;
     * }} options
     */
    constructor(options) {
      var sources = /* @__PURE__ */ new Map();
      var add_source = (key2, value) => {
        var s = /* @__PURE__ */ mutable_source(value, false, false);
        sources.set(key2, s);
        return s;
      };
      const props = new Proxy(
        { ...options.props || {}, $$events: {} },
        {
          get(target, prop2) {
            return get$1(sources.get(prop2) ?? add_source(prop2, Reflect.get(target, prop2)));
          },
          has(target, prop2) {
            if (prop2 === LEGACY_PROPS) return true;
            get$1(sources.get(prop2) ?? add_source(prop2, Reflect.get(target, prop2)));
            return Reflect.has(target, prop2);
          },
          set(target, prop2, value) {
            set(sources.get(prop2) ?? add_source(prop2, value), value);
            return Reflect.set(target, prop2, value);
          }
        }
      );
      const render_options = {
        target: options.target,
        anchor: options.anchor,
        props,
        context: options.context,
        intro: options.intro ?? false,
        recover: options.recover,
        transformError: options.transformError
      };
      this.#instance = options.hydrate ? hydrate(options.component, render_options) : mount(options.component, render_options);
      if (!options?.props?.$$host || options.sync === false) {
        flushSync();
      }
      this.#events = props.$$events;
      for (const key2 of Object.keys(this.#instance)) {
        if (key2 === "$set" || key2 === "$destroy" || key2 === "$on") continue;
        define_property(this, key2, {
          get() {
            return this.#instance[key2];
          },
          /** @param {any} value */
          set(value) {
            this.#instance[key2] = value;
          },
          enumerable: true
        });
      }
      this.#instance.$set = /** @param {Record<string, any>} next */
      (next2) => {
        Object.assign(props, next2);
      };
      this.#instance.$destroy = () => {
        unmount(this.#instance);
      };
    }
    /** @param {Record<string, any>} props */
    $set(props) {
      this.#instance.$set(props);
    }
    /**
     * @param {string} event
     * @param {(...args: any[]) => any} callback
     * @returns {any}
     */
    $on(event2, callback) {
      this.#events[event2] = this.#events[event2] || [];
      const cb = (...args) => callback.call(this, ...args);
      this.#events[event2].push(cb);
      return () => {
        this.#events[event2] = this.#events[event2].filter(
          /** @param {any} fn */
          (fn) => fn !== cb
        );
      };
    }
    $destroy() {
      this.#instance.$destroy();
    }
  }
  let SvelteElement = class {
  };
  if (typeof HTMLElement === "function") {
    SvelteElement = class extends HTMLElement {
      /** The Svelte component constructor */
      $$ctor;
      /** Slots */
      $$s;
      /** @type {any} The Svelte component instance */
      $$c;
      /** Whether or not the custom element is connected */
      $$cn = false;
      /** @type {Record<string, any>} Component props data */
      $$d = {};
      /** `true` if currently in the process of reflecting component props back to attributes */
      $$r = false;
      /** @type {Record<string, CustomElementPropDefinition>} Props definition (name, reflected, type etc) */
      $$p_d = {};
      /** @type {Record<string, EventListenerOrEventListenerObject[]>} Event listeners */
      $$l = {};
      /** @type {Map<EventListenerOrEventListenerObject, Function>} Event listener unsubscribe functions */
      $$l_u = /* @__PURE__ */ new Map();
      /** @type {any} The managed render effect for reflecting attributes */
      $$me;
      /** @type {ShadowRoot | null} The ShadowRoot of the custom element */
      $$shadowRoot = null;
      /**
       * @param {*} $$componentCtor
       * @param {*} $$slots
       * @param {ShadowRootInit | undefined} shadow_root_init
       */
      constructor($$componentCtor, $$slots, shadow_root_init) {
        super();
        this.$$ctor = $$componentCtor;
        this.$$s = $$slots;
        if (shadow_root_init) {
          this.$$shadowRoot = this.attachShadow(shadow_root_init);
        }
      }
      /**
       * @param {string} type
       * @param {EventListenerOrEventListenerObject} listener
       * @param {boolean | AddEventListenerOptions} [options]
       */
      addEventListener(type, listener, options) {
        this.$$l[type] = this.$$l[type] || [];
        this.$$l[type].push(listener);
        if (this.$$c) {
          const unsub = this.$$c.$on(type, listener);
          this.$$l_u.set(listener, unsub);
        }
        super.addEventListener(type, listener, options);
      }
      /**
       * @param {string} type
       * @param {EventListenerOrEventListenerObject} listener
       * @param {boolean | AddEventListenerOptions} [options]
       */
      removeEventListener(type, listener, options) {
        super.removeEventListener(type, listener, options);
        if (this.$$c) {
          const unsub = this.$$l_u.get(listener);
          if (unsub) {
            unsub();
            this.$$l_u.delete(listener);
          }
        }
      }
      async connectedCallback() {
        this.$$cn = true;
        if (!this.$$c) {
          let create_slot = function(name) {
            return (anchor) => {
              const slot = create_element("slot");
              if (name !== "default") slot.name = name;
              append(anchor, slot);
            };
          };
          await Promise.resolve();
          if (!this.$$cn || this.$$c) {
            return;
          }
          const $$slots = {};
          const existing_slots = get_custom_elements_slots(this);
          for (const name of this.$$s) {
            if (name in existing_slots) {
              if (name === "default" && !this.$$d.children) {
                this.$$d.children = create_slot(name);
                $$slots.default = true;
              } else {
                $$slots[name] = create_slot(name);
              }
            }
          }
          for (const attribute of this.attributes) {
            const name = this.$$g_p(attribute.name);
            if (!(name in this.$$d)) {
              this.$$d[name] = get_custom_element_value(name, attribute.value, this.$$p_d, "toProp");
            }
          }
          for (const key2 in this.$$p_d) {
            if (!(key2 in this.$$d) && this[key2] !== void 0) {
              this.$$d[key2] = this[key2];
              delete this[key2];
            }
          }
          this.$$c = createClassComponent({
            component: this.$$ctor,
            target: this.$$shadowRoot || this,
            props: {
              ...this.$$d,
              $$slots,
              $$host: this
            }
          });
          this.$$me = effect_root(() => {
            render_effect(() => {
              this.$$r = true;
              for (const key2 of object_keys(this.$$c)) {
                if (!this.$$p_d[key2]?.reflect) continue;
                this.$$d[key2] = this.$$c[key2];
                const attribute_value = get_custom_element_value(
                  key2,
                  this.$$d[key2],
                  this.$$p_d,
                  "toAttribute"
                );
                if (attribute_value == null) {
                  this.removeAttribute(this.$$p_d[key2].attribute || key2);
                } else {
                  this.setAttribute(this.$$p_d[key2].attribute || key2, attribute_value);
                }
              }
              this.$$r = false;
            });
          });
          for (const type in this.$$l) {
            for (const listener of this.$$l[type]) {
              const unsub = this.$$c.$on(type, listener);
              this.$$l_u.set(listener, unsub);
            }
          }
          this.$$l = {};
        }
      }
      // We don't need this when working within Svelte code, but for compatibility of people using this outside of Svelte
      // and setting attributes through setAttribute etc, this is helpful
      /**
       * @param {string} attr
       * @param {string} _oldValue
       * @param {string} newValue
       */
      attributeChangedCallback(attr, _oldValue, newValue) {
        if (this.$$r) return;
        attr = this.$$g_p(attr);
        this.$$d[attr] = get_custom_element_value(attr, newValue, this.$$p_d, "toProp");
        this.$$c?.$set({ [attr]: this.$$d[attr] });
      }
      disconnectedCallback() {
        this.$$cn = false;
        Promise.resolve().then(() => {
          if (!this.$$cn && this.$$c) {
            this.$$c.$destroy();
            this.$$me();
            this.$$c = void 0;
          }
        });
      }
      /**
       * @param {string} attribute_name
       */
      $$g_p(attribute_name) {
        return object_keys(this.$$p_d).find(
          (key2) => this.$$p_d[key2].attribute === attribute_name || !this.$$p_d[key2].attribute && key2.toLowerCase() === attribute_name
        ) || attribute_name;
      }
    };
  }
  function get_custom_element_value(prop2, value, props_definition, transform) {
    const type = props_definition[prop2]?.type;
    value = type === "Boolean" && typeof value !== "boolean" ? value != null : value;
    if (!transform || !props_definition[prop2]) {
      return value;
    } else if (transform === "toAttribute") {
      switch (type) {
        case "Object":
        case "Array":
          return value == null ? null : JSON.stringify(value);
        case "Boolean":
          return value ? "" : null;
        case "Number":
          return value == null ? null : value;
        default:
          return value;
      }
    } else {
      switch (type) {
        case "Object":
        case "Array":
          return value && JSON.parse(value);
        case "Boolean":
          return value;
        // conversion already handled above
        case "Number":
          return value != null ? +value : value;
        default:
          return value;
      }
    }
  }
  function get_custom_elements_slots(element) {
    const result = {};
    element.childNodes.forEach((node) => {
      result[
        /** @type {Element} node */
        node.slot || "default"
      ] = true;
    });
    return result;
  }
  function create_custom_element(Component, props_definition, slots, exports, shadow_root_init, extend) {
    let Class = class extends SvelteElement {
      constructor() {
        super(Component, slots, shadow_root_init);
        this.$$p_d = props_definition;
      }
      static get observedAttributes() {
        return object_keys(props_definition).map(
          (key2) => (props_definition[key2].attribute || key2).toLowerCase()
        );
      }
    };
    object_keys(props_definition).forEach((prop2) => {
      define_property(Class.prototype, prop2, {
        get() {
          return this.$$c && prop2 in this.$$c ? this.$$c[prop2] : this.$$d[prop2];
        },
        set(value) {
          value = get_custom_element_value(prop2, value, props_definition);
          this.$$d[prop2] = value;
          var component2 = this.$$c;
          if (component2) {
            var setter = get_descriptor(component2, prop2)?.get;
            if (setter) {
              component2[prop2] = value;
            } else {
              component2.$set({ [prop2]: value });
            }
          }
        }
      });
    });
    exports.forEach((property) => {
      define_property(Class.prototype, property, {
        get() {
          return this.$$c?.[property];
        }
      });
    });
    Component.element = /** @type {any} */
    Class;
    return Class;
  }
  var rest_excludes$3 = /* @__PURE__ */ new Set(["$$slots", "$$events", "$$legacy", "$$host", "loading"]);
  var root$6 = /* @__PURE__ */ from_html(`<div class="altcha-checkbox"><input/> <svg aria-hidden="true" width="12" height="9" viewBox="0 0 12 9"><polyline points="1 5 4 8 11 1"></polyline></svg> <div class="altcha-spinner altcha-checkbox-spinner" aria-hidden="true"></div></div>`);
  function Checkbox($$anchor, $$props) {
    push($$props, true);
    let loading = prop($$props, "loading"), rest = /* @__PURE__ */ rest_props($$props, rest_excludes$3);
    var $$exports = {
      get loading() {
        return loading();
      },
      set loading($$value) {
        loading($$value);
        flushSync();
      }
    };
    var div = root$6();
    var input = child(div);
    attribute_effect(input, () => ({ type: "checkbox", ...rest }), void 0, void 0, void 0, void 0, true);
    next(4);
    reset(div);
    template_effect(() => set_attribute(div, "data-loading", loading()));
    append($$anchor, div);
    return pop($$exports);
  }
  create_custom_element(Checkbox, { loading: {} }, [], [], { mode: "open" });
  var rest_excludes$2 = /* @__PURE__ */ new Set(["$$slots", "$$events", "$$legacy", "$$host", "loading"]);
  var root$5 = /* @__PURE__ */ from_html(`<div class="altcha-checkbox-native"><input/> <div class="altcha-spinner altcha-checkbox-native-spinner"></div></div>`);
  function CheckboxNative($$anchor, $$props) {
    push($$props, true);
    let loading = prop($$props, "loading"), rest = /* @__PURE__ */ rest_props($$props, rest_excludes$2);
    var $$exports = {
      get loading() {
        return loading();
      },
      set loading($$value) {
        loading($$value);
        flushSync();
      }
    };
    var div = root$5();
    var input = child(div);
    attribute_effect(input, () => ({ type: "checkbox", ...rest }), void 0, void 0, void 0, void 0, true);
    next(2);
    reset(div);
    template_effect(() => set_attribute(div, "data-loading", loading()));
    append($$anchor, div);
    return pop($$exports);
  }
  create_custom_element(CheckboxNative, { loading: {} }, [], [], { mode: "open" });
  const icon = ($$anchor) => {
    var svg = root$4();
    append($$anchor, svg);
  };
  var root$4 = /* @__PURE__ */ from_svg(`<svg width="22" height="22" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.33955 16.4279C5.88954 20.6586 12.1971 21.2105 16.4279 17.6604C18.4699 15.947 19.6548 13.5911 19.9352 11.1365L17.9886 10.4279C17.8738 12.5624 16.909 14.6459 15.1423 16.1284C11.7577 18.9684 6.71167 18.5269 3.87164 15.1423C1.03163 11.7577 1.4731 6.71166 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577C16.9767 5.86872 17.5322 7.02798 17.804 8.2324L19.9522 9.01429C19.7622 7.07737 19.0059 5.17558 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956C-0.658625 5.88958 -1.21046 12.1971 2.33955 16.4279Z" fill="currentColor"></path><path d="M3.57212 2.33956C1.65755 3.94607 0.496389 6.11731 0.12782 8.40523L2.04639 9.13961C2.26047 7.15832 3.21057 5.25375 4.8577 3.87164C8.24231 1.03162 13.2883 1.4731 16.1284 4.8577L13.8302 6.78606L19.9633 9.13364C19.7929 7.15555 19.0335 5.20847 17.6604 3.57212C14.1104 -0.658624 7.80283 -1.21043 3.57212 2.33956Z" fill="currentColor"></path><path d="M7 10H5C5 12.7614 7.23858 15 10 15C12.7614 15 15 12.7614 15 10H13C13 11.6569 11.6569 13 10 13C8.3431 13 7 11.6569 7 10Z" fill="currentColor"></path></svg>`);
  var root_1$3 = /* @__PURE__ */ from_html(`<a target="_blank" rel="noopener" class="altcha-logo"><!></a>`);
  var root_2$3 = /* @__PURE__ */ from_html(`<span class="altcha-logo" aria-hidden="true"><!></span>`);
  var root_3$3 = /* @__PURE__ */ from_html(`<div><!></div>`);
  function Logo($$anchor, $$props) {
    push($$props, true);
    let link = prop($$props, "link", 7, false), strings = prop($$props, "strings");
    const website = "https://altcha.org";
    var $$exports = {
      get link() {
        return link();
      },
      set link($$value = false) {
        link($$value);
        flushSync();
      },
      get strings() {
        return strings();
      },
      set strings($$value) {
        strings($$value);
        flushSync();
      }
    };
    var div = root_3$3();
    var node = child(div);
    {
      var consequent = ($$anchor2) => {
        var a = root_1$3();
        set_attribute(a, "href", website);
        var node_1 = child(a);
        icon(node_1);
        reset(a);
        template_effect(() => set_attribute(a, "aria-label", strings().ariaLinkLabel));
        append($$anchor2, a);
      };
      var alternate = ($$anchor2) => {
        var span = root_2$3();
        var node_2 = child(span);
        icon(node_2);
        reset(span);
        append($$anchor2, span);
      };
      if_block(node, ($$render) => {
        if (link()) $$render(consequent);
        else $$render(alternate, -1);
      });
    }
    reset(div);
    append($$anchor, div);
    return pop($$exports);
  }
  create_custom_element(Logo, { link: {}, strings: {} }, [], [], { mode: "open" });
  var root$3 = /* @__PURE__ */ from_html(`<div class="altcha-footer"><p></p> <!></div>`);
  function Footer($$anchor, $$props) {
    push($$props, true);
    let logo = prop($$props, "logo"), strings = prop($$props, "strings");
    var $$exports = {
      get logo() {
        return logo();
      },
      set logo($$value) {
        logo($$value);
        flushSync();
      },
      get strings() {
        return strings();
      },
      set strings($$value) {
        strings($$value);
        flushSync();
      }
    };
    var div = root$3();
    var p = child(div);
    html(p, () => strings().footer, true);
    reset(p);
    var node = sibling(p, 2);
    {
      var consequent = ($$anchor2) => {
        Logo($$anchor2, {
          get strings() {
            return strings();
          }
        });
      };
      if_block(node, ($$render) => {
        if (logo()) $$render(consequent);
      });
    }
    reset(div);
    append($$anchor, div);
    return pop($$exports);
  }
  create_custom_element(Footer, { logo: {}, strings: {} }, [], [], { mode: "open" });
  var rest_excludes$1 = /* @__PURE__ */ new Set(["$$slots", "$$events", "$$legacy", "$$host", "loading"]);
  var root$2 = /* @__PURE__ */ from_html(`<div class="altcha-switch"><input/> <div class="altcha-switch-toggle"><div class="altcha-spinner altcha-switch-spinner"></div></div></div>`);
  function Switch($$anchor, $$props) {
    push($$props, true);
    let loading = prop($$props, "loading"), rest = /* @__PURE__ */ rest_props($$props, rest_excludes$1);
    var $$exports = {
      get loading() {
        return loading();
      },
      set loading($$value) {
        loading($$value);
        flushSync();
      }
    };
    var div = root$2();
    var input = child(div);
    attribute_effect(input, () => ({ type: "checkbox", ...rest }), void 0, void 0, void 0, void 0, true);
    next(2);
    reset(div);
    template_effect(() => set_attribute(div, "data-loading", loading()));
    append($$anchor, div);
    return pop($$exports);
  }
  create_custom_element(Switch, { loading: {} }, [], [], { mode: "open" });
  var AudioState = /* @__PURE__ */ ((AudioState2) => {
    AudioState2["ERROR"] = "error";
    AudioState2["LOADING"] = "loading";
    AudioState2["PLAYING"] = "playing";
    AudioState2["PAUSED"] = "paused";
    AudioState2["READY"] = "ready";
    return AudioState2;
  })(AudioState || {});
  var HmacAlgorithm = /* @__PURE__ */ ((HmacAlgorithm2) => {
    HmacAlgorithm2["SHA_256"] = "SHA-256";
    HmacAlgorithm2["SHA_384"] = "SHA-384";
    HmacAlgorithm2["SHA_512"] = "SHA-512";
    return HmacAlgorithm2;
  })(HmacAlgorithm || {});
  var State = /* @__PURE__ */ ((State2) => {
    State2["CODE"] = "code";
    State2["ERROR"] = "error";
    State2["VERIFIED"] = "verified";
    State2["VERIFYING"] = "verifying";
    State2["UNVERIFIED"] = "unverified";
    State2["EXPIRED"] = "expired";
    return State2;
  })(State || {});
  var root$1 = /* @__PURE__ */ from_html(`<div class="altcha-spinner"></div>`);
  var root_1$2 = /* @__PURE__ */ from_svg(`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM10.9999 16.0002V18.0002H12.9999V16.0002H10.9999ZM10.9999 9.00017V14.0002H12.9999V9.00017H10.9999Z"></path></svg>`);
  var root_2$2 = /* @__PURE__ */ from_svg(`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15 7C15 6.44772 15.4477 6 16 6C16.5523 6 17 6.44772 17 7V17C17 17.5523 16.5523 18 16 18C15.4477 18 15 17.5523 15 17V7ZM7 7C7 6.44772 7.44772 6 8 6C8.55228 6 9 6.44772 9 7V17C9 17.5523 8.55228 18 8 18C7.44772 18 7 17.5523 7 17V7Z"></path></svg>`);
  var root_3$2 = /* @__PURE__ */ from_svg(`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4 12H7C8.10457 12 9 12.8954 9 14V19C9 20.1046 8.10457 21 7 21H4C2.89543 21 2 20.1046 2 19V12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12V19C22 20.1046 21.1046 21 20 21H17C15.8954 21 15 20.1046 15 19V14C15 12.8954 15.8954 12 17 12H20C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12Z"></path></svg>`);
  var root_4$1 = /* @__PURE__ */ from_html(`<button type="button" class="altcha-button altcha-button-secondary"><!></button>`);
  var root_5$1 = /* @__PURE__ */ from_html(`<!> <button type="button" class="altcha-button altcha-button-secondary"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2V4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 9.25022 5.38734 6.82447 7.50024 5.38451L7.5 8H9.5V2L3.5 2V4L5.99918 3.99989C3.57075 5.82434 2 8.72873 2 12Z"></path></svg></button>`, 1);
  var root_6$1 = /* @__PURE__ */ from_html(`<div class="altcha-code-challenge-title" role="heading" aria-level="2"> </div>`);
  var root_7$1 = /* @__PURE__ */ from_html(`<audio hidden="" autoplay=""></audio>`);
  var root_8$1 = /* @__PURE__ */ from_html(`<div class="altcha-code-challenge"><form data-code-challenge="true"><!> <p class="altcha-code-challenge-text"> </p> <img class="altcha-code-challenge-image"/> <div class="altcha-sr-only" role="status"> </div> <div class="altcha-code-challenge-row"><!> <input type="text" class="altcha-input" autocomplete="off" name="" required=""/> <!></div> <div class="altcha-code-challenge-buttons"><button type="submit" class="altcha-button"> </button> <button type="button" class="altcha-button altcha-button-secondary"> </button></div></form> <!></div>`);
  function Code($$anchor, $$props) {
    push($$props, true);
    let audioUrl = prop($$props, "audioUrl"), codeChallenge = prop($$props, "codeChallenge"), config = prop($$props, "config"), imageUrl = prop($$props, "imageUrl"), onCancel = prop($$props, "onCancel"), onReload = prop($$props, "onReload"), onSubmit = prop($$props, "onSubmit"), strings = prop($$props, "strings"), titleId = prop($$props, "titleId");
    let audioState = /* @__PURE__ */ state(void 0);
    let elAudio = /* @__PURE__ */ state(void 0);
    let elAudioButton = /* @__PURE__ */ state(void 0);
    let elInput = /* @__PURE__ */ state(void 0);
    let loading = /* @__PURE__ */ state(false);
    let code = /* @__PURE__ */ state("");
    let playAudio = /* @__PURE__ */ state(false);
    onMount(() => {
      if (!config().disableAutoFocus) {
        tick().then(() => {
          (config().codeChallengeButtonsPlacement === "start" && get$1(elAudioButton) ? get$1(elAudioButton) : get$1(elInput))?.focus();
        });
      }
      return () => {
        if (get$1(elAudio)) {
          get$1(elAudio).pause();
          set(elAudio, void 0);
        }
      };
    });
    function onAudioEnded() {
      set(audioState, AudioState.PAUSED, true);
    }
    function onAudioError(ev) {
      set(audioState, AudioState.ERROR, true);
    }
    function onAudioCanPlay() {
      set(audioState, AudioState.READY, true);
    }
    function onAudioLoadStart() {
      set(audioState, AudioState.LOADING, true);
    }
    function onAudioPlaying() {
      set(audioState, AudioState.PLAYING, true);
    }
    function onAudioPause() {
      if (get$1(audioState) !== AudioState.ERROR) {
        set(audioState, AudioState.PAUSED, true);
      }
    }
    function onInputKeyDown(ev) {
      if (ev.code === "Space" && codeChallenge().audio) {
        ev.preventDefault();
        ev.stopPropagation();
        onPlayAudio();
      }
    }
    function onSubmitCapture(ev) {
      ev.preventDefault();
      ev.stopPropagation();
      onSubmit()?.(get$1(code));
    }
    function startAudio(el) {
      el.play().catch((err) => {
        if (!(err instanceof DOMException && (err.name === "AbortError" || err.name === "NotSupportedError"))) {
          throw err;
        }
      });
    }
    function onPlayAudio() {
      if (get$1(elAudio)) {
        if (get$1(audioState) === AudioState.LOADING) ;
        else if (!get$1(elAudio).paused) {
          get$1(elAudio).pause();
        } else {
          if (audioUrl() && get$1(elAudio).src !== audioUrl()) {
            get$1(elAudio).src = audioUrl();
          }
          get$1(elAudio).currentTime = 0;
          startAudio(get$1(elAudio));
        }
      } else {
        set(playAudio, true);
        requestAnimationFrame(() => {
          if (get$1(elAudio) && audioUrl()) {
            get$1(elAudio).src = audioUrl();
            startAudio(get$1(elAudio));
          }
        });
      }
    }
    var $$exports = {
      get audioUrl() {
        return audioUrl();
      },
      set audioUrl($$value) {
        audioUrl($$value);
        flushSync();
      },
      get codeChallenge() {
        return codeChallenge();
      },
      set codeChallenge($$value) {
        codeChallenge($$value);
        flushSync();
      },
      get config() {
        return config();
      },
      set config($$value) {
        config($$value);
        flushSync();
      },
      get imageUrl() {
        return imageUrl();
      },
      set imageUrl($$value) {
        imageUrl($$value);
        flushSync();
      },
      get onCancel() {
        return onCancel();
      },
      set onCancel($$value) {
        onCancel($$value);
        flushSync();
      },
      get onReload() {
        return onReload();
      },
      set onReload($$value) {
        onReload($$value);
        flushSync();
      },
      get onSubmit() {
        return onSubmit();
      },
      set onSubmit($$value) {
        onSubmit($$value);
        flushSync();
      },
      get strings() {
        return strings();
      },
      set strings($$value) {
        strings($$value);
        flushSync();
      },
      get titleId() {
        return titleId();
      },
      set titleId($$value) {
        titleId($$value);
        flushSync();
      }
    };
    var div = root_8$1();
    var form = child(div);
    {
      const actions = ($$anchor2) => {
        var fragment = root_5$1();
        var node = first_child(fragment);
        {
          var consequent_3 = ($$anchor3) => {
            var button = root_4$1();
            var node_1 = child(button);
            {
              var consequent = ($$anchor4) => {
                var div_1 = root$1();
                append($$anchor4, div_1);
              };
              var consequent_1 = ($$anchor4) => {
                var svg = root_1$2();
                append($$anchor4, svg);
              };
              var consequent_2 = ($$anchor4) => {
                var svg_1 = root_2$2();
                append($$anchor4, svg_1);
              };
              var alternate = ($$anchor4) => {
                var svg_2 = root_3$2();
                append($$anchor4, svg_2);
              };
              if_block(node_1, ($$render) => {
                if (get$1(audioState) === AudioState.LOADING) $$render(consequent);
                else if (get$1(audioState) === AudioState.ERROR) $$render(consequent_1, 1);
                else if (get$1(audioState) === AudioState.PLAYING) $$render(consequent_2, 2);
                else $$render(alternate, -1);
              });
            }
            reset(button);
            bind_this(button, ($$value) => set(elAudioButton, $$value), () => get$1(elAudioButton));
            template_effect(() => {
              set_attribute(button, "title", strings().getAudioChallenge);
              set_attribute(button, "aria-disabled", get$1(audioState) === AudioState.LOADING || get$1(audioState) === AudioState.ERROR ? "true" : void 0);
              set_attribute(button, "aria-label", strings().getAudioChallenge);
            });
            event(
              "click",
              button,
              () => {
                if (get$1(audioState) !== AudioState.ERROR) {
                  onPlayAudio();
                }
              },
              true
            );
            append($$anchor3, button);
          };
          if_block(node, ($$render) => {
            if (codeChallenge().audio) $$render(consequent_3);
          });
        }
        var button_1 = sibling(node, 2);
        template_effect(() => {
          set_attribute(button_1, "title", strings().reload);
          set_attribute(button_1, "aria-label", strings().reload);
        });
        event("click", button_1, () => onReload()?.(), true);
        append($$anchor2, fragment);
      };
      var node_2 = child(form);
      {
        var consequent_4 = ($$anchor2) => {
          var div_2 = root_6$1();
          var text2 = only_child(div_2, true);
          template_effect(() => {
            set_attribute(div_2, "id", titleId());
            set_text(text2, strings().verificationRequired);
          });
          append($$anchor2, div_2);
        };
        if_block(node_2, ($$render) => {
          if (config().codeChallengeDisplay !== "standard") $$render(consequent_4);
        });
      }
      var p = sibling(node_2, 2);
      var text_1 = only_child(p, true);
      var img = sibling(p, 2);
      var div_3 = sibling(img, 2);
      var text_2 = only_child(div_3, true);
      var div_4 = sibling(div_3, 2);
      var node_3 = child(div_4);
      {
        var consequent_5 = ($$anchor2) => {
          actions($$anchor2);
        };
        if_block(node_3, ($$render) => {
          if (config().codeChallengeButtonsPlacement === "start") $$render(consequent_5);
        });
      }
      var input = sibling(node_3, 2);
      remove_input_defaults(input);
      input.disabled = get$1(loading);
      bind_this(input, ($$value) => set(elInput, $$value), () => get$1(elInput));
      var node_4 = sibling(input, 2);
      {
        var consequent_6 = ($$anchor2) => {
          actions($$anchor2);
        };
        if_block(node_4, ($$render) => {
          if (config().codeChallengeButtonsPlacement !== "start") $$render(consequent_6);
        });
      }
      reset(div_4);
      var div_5 = sibling(div_4, 2);
      var button_2 = child(div_5);
      var text_3 = only_child(button_2, true);
      var button_3 = sibling(button_2, 2);
      var text_4 = only_child(button_3, true);
      reset(div_5);
      reset(form);
      template_effect(() => {
        set_text(text_1, strings().enterCodeFromImage);
        set_attribute(img, "src", imageUrl());
        set_attribute(img, "alt", strings().codeImageAlt);
        set_text(text_2, get$1(audioState) === AudioState.LOADING ? strings().loading : get$1(audioState) === AudioState.ERROR ? strings().audioError : "");
        set_attribute(input, "minlength", codeChallenge().length || 1);
        set_attribute(input, "maxlength", codeChallenge().length);
        set_attribute(input, "placeholder", strings().enterCode);
        set_attribute(input, "aria-label", codeChallenge().audio ? strings().enterCodeAria : void 0);
        set_attribute(button_2, "aria-label", strings().verify);
        set_text(text_3, strings().verify);
        set_attribute(button_3, "aria-label", strings().cancel);
        set_text(text_4, strings().cancel);
      });
      delegated("keydown", input, onInputKeyDown);
      bind_value(input, () => get$1(code), ($$value) => set(code, $$value));
      event("click", button_3, () => onCancel()?.(), true);
    }
    var node_5 = sibling(form, 2);
    {
      var consequent_7 = ($$anchor2) => {
        var audio = root_7$1();
        bind_this(audio, ($$value) => set(elAudio, $$value), () => get$1(elAudio));
        event("error", audio, onAudioError);
        event("loadstart", audio, onAudioLoadStart);
        event("canplay", audio, onAudioCanPlay);
        event("pause", audio, onAudioPause);
        event("playing", audio, onAudioPlaying);
        event("ended", audio, onAudioEnded);
        append($$anchor2, audio);
      };
      if_block(node_5, ($$render) => {
        if (get$1(playAudio)) $$render(consequent_7);
      });
    }
    reset(div);
    event("submit", form, onSubmitCapture, true);
    append($$anchor, div);
    return pop($$exports);
  }
  delegate(["keydown"]);
  create_custom_element(
    Code,
    {
      audioUrl: {},
      codeChallenge: {},
      config: {},
      imageUrl: {},
      onCancel: {},
      onReload: {},
      onSubmit: {},
      strings: {},
      titleId: {}
    },
    [],
    [],
    { mode: "open" }
  );
  var rest_excludes = /* @__PURE__ */ new Set([
    "$$slots",
    "$$events",
    "$$legacy",
    "$$host",
    "anchor",
    "children",
    "closeLabel",
    "display",
    "backdrop",
    "onClickOutside",
    "onClickOutsideDelay",
    "onClose",
    "placement",
    "updateUISignal",
    "variant"
  ]);
  var root = /* @__PURE__ */ from_html(`<div class="altcha-popover-backdrop" data-backdrop=""></div>`);
  var root_1$1 = /* @__PURE__ */ from_html(`<div class="altcha-popover-arrow"></div>`);
  var root_2$1 = /* @__PURE__ */ from_html(`<button type="button" class="altcha-popover-close">&times;</button>`);
  var root_3$1 = /* @__PURE__ */ from_html(`<!> <div><!> <!> <div class="altcha-popover-content"><!></div></div>`, 1);
  function Popover($$anchor, $$props) {
    push($$props, true);
    let anchor = prop($$props, "anchor"), children = prop($$props, "children"), closeLabel = prop($$props, "closeLabel"), display = prop($$props, "display", 7, "standard"), backdrop = prop($$props, "backdrop", 7, false), onClickOutside = prop($$props, "onClickOutside"), onClickOutsideDelay = prop($$props, "onClickOutsideDelay", 7, 600), onClose = prop($$props, "onClose"), placement = prop($$props, "placement", 7, "auto"), updateUISignal = prop($$props, "updateUISignal"), variant = prop($$props, "variant", 7, "neutral"), rest = /* @__PURE__ */ rest_props($$props, rest_excludes);
    let el = /* @__PURE__ */ state(void 0);
    let elBackdrop = /* @__PURE__ */ state(void 0);
    let top = /* @__PURE__ */ state(false);
    let mountedAt = /* @__PURE__ */ state(0);
    let focusInside = false;
    const modal = /* @__PURE__ */ user_derived(() => display() !== "standard");
    user_effect(() => {
      if (placement() !== "auto") {
        set(top, placement() === "top");
      }
    });
    user_effect(() => {
      if (updateUISignal()) {
        reposition();
      }
    });
    onMount(() => {
      const moveToBody = display() === "bottomsheet" || display() === "overlay";
      const elPrevFocus = document.activeElement;
      if (moveToBody) {
        get$1(elBackdrop) && document.body.append(get$1(elBackdrop));
        get$1(el) && document.body.append(get$1(el));
      }
      reposition();
      tick().then(() => {
        set(mountedAt, Date.now(), true);
      });
      return () => {
        const elActive = document.activeElement;
        if (focusInside && (!elActive || elActive === document.body || get$1(el)?.contains(elActive)) && elPrevFocus instanceof HTMLElement && elPrevFocus.isConnected && !get$1(el)?.contains(elPrevFocus)) {
          elPrevFocus.focus();
        }
        if (moveToBody) {
          get$1(elBackdrop) && document.body.removeChild(get$1(elBackdrop));
          get$1(el) && document.body.removeChild(get$1(el));
        }
      };
    });
    function getTabbable(container) {
      return [
        ...container.querySelectorAll("a[href], button, input, select, textarea, [tabindex]")
      ].filter((item) => item.tabIndex >= 0 && !item.matches(":disabled") && item.getClientRects().length > 0);
    }
    function onCloseClick() {
      onClose()?.();
    }
    function onWindowClick(ev) {
      const target = ev.target;
      if (!get$1(el)?.contains(target) && (!onClickOutsideDelay() || get$1(mountedAt) + onClickOutsideDelay() < Date.now())) {
        onClickOutside()?.();
      }
    }
    function onWindowFocusIn(ev) {
      focusInside = !!get$1(el)?.contains(ev.target);
    }
    function onWindowPointerDown(ev) {
      if (!get$1(el)?.contains(ev.target)) {
        focusInside = false;
      }
    }
    function onWindowKeyDown(ev) {
      if (!get$1(el) || ev.defaultPrevented) {
        return;
      }
      const focusInside2 = get$1(el).contains(document.activeElement);
      if (ev.key === "Escape" && onClose() && (get$1(modal) || focusInside2)) {
        ev.preventDefault();
        onClose()();
      } else if (ev.key === "Tab" && get$1(modal)) {
        const items = getTabbable(get$1(el));
        if (!items.length) {
          return;
        }
        const index = focusInside2 ? items.indexOf(document.activeElement) : -1;
        if (index === -1 || (ev.shiftKey ? index === 0 : index === items.length - 1)) {
          ev.preventDefault();
          items[ev.shiftKey ? items.length - 1 : 0].focus();
        }
      }
    }
    function onWindowResize() {
      reposition();
    }
    function onWindowScroll() {
      reposition();
    }
    function reposition() {
      if (anchor() && placement() === "auto" && get$1(el)) {
        const boundary = anchor().getBoundingClientRect();
        const bottomGap = document.documentElement.clientHeight - (boundary.top + boundary.height);
        const newTop = bottomGap < get$1(el).clientHeight;
        if (get$1(top) !== newTop) {
          set(top, newTop);
        }
      }
    }
    var $$exports = {
      get anchor() {
        return anchor();
      },
      set anchor($$value) {
        anchor($$value);
        flushSync();
      },
      get children() {
        return children();
      },
      set children($$value) {
        children($$value);
        flushSync();
      },
      get closeLabel() {
        return closeLabel();
      },
      set closeLabel($$value) {
        closeLabel($$value);
        flushSync();
      },
      get display() {
        return display();
      },
      set display($$value = "standard") {
        display($$value);
        flushSync();
      },
      get backdrop() {
        return backdrop();
      },
      set backdrop($$value = false) {
        backdrop($$value);
        flushSync();
      },
      get onClickOutside() {
        return onClickOutside();
      },
      set onClickOutside($$value) {
        onClickOutside($$value);
        flushSync();
      },
      get onClickOutsideDelay() {
        return onClickOutsideDelay();
      },
      set onClickOutsideDelay($$value = 600) {
        onClickOutsideDelay($$value);
        flushSync();
      },
      get onClose() {
        return onClose();
      },
      set onClose($$value) {
        onClose($$value);
        flushSync();
      },
      get placement() {
        return placement();
      },
      set placement($$value = "auto") {
        placement($$value);
        flushSync();
      },
      get updateUISignal() {
        return updateUISignal();
      },
      set updateUISignal($$value) {
        updateUISignal($$value);
        flushSync();
      },
      get variant() {
        return variant();
      },
      set variant($$value = "neutral") {
        variant($$value);
        flushSync();
      }
    };
    var fragment = root_3$1();
    event("click", $window, onWindowClick, true);
    event("focusin", $window, onWindowFocusIn, true);
    event("pointerdown", $window, onWindowPointerDown, true);
    event("keydown", $window, onWindowKeyDown);
    event("resize", $window, onWindowResize);
    event("scroll", $window, onWindowScroll);
    var node = first_child(fragment);
    {
      var consequent = ($$anchor2) => {
        var div = root();
        bind_this(div, ($$value) => set(elBackdrop, $$value), () => get$1(elBackdrop));
        append($$anchor2, div);
      };
      if_block(node, ($$render) => {
        if (backdrop()) $$render(consequent);
      });
    }
    var div_1 = sibling(node, 2);
    attribute_effect(div_1, () => ({
      ...rest,
      class: `altcha-popover ${($$props.class || "") ?? ""}`,
      "aria-modal": get$1(modal) ? "true" : void 0,
      "data-popover": true,
      "data-variant": variant(),
      "data-top": get$1(top),
      "data-display": display()
    }));
    var node_1 = child(div_1);
    {
      var consequent_1 = ($$anchor2) => {
        var div_2 = root_1$1();
        append($$anchor2, div_2);
      };
      if_block(node_1, ($$render) => {
        if (display() === "standard") $$render(consequent_1);
      });
    }
    var node_2 = sibling(node_1, 2);
    {
      var consequent_2 = ($$anchor2) => {
        var button = root_2$1();
        template_effect(() => set_attribute(button, "aria-label", closeLabel()));
        delegated("click", button, onCloseClick);
        append($$anchor2, button);
      };
      if_block(node_2, ($$render) => {
        if (display() !== "standard") $$render(consequent_2);
      });
    }
    var div_3 = sibling(node_2, 2);
    var node_3 = child(div_3);
    snippet(node_3, () => children() ?? noop);
    reset(div_3);
    reset(div_1);
    bind_this(div_1, ($$value) => set(el, $$value), () => get$1(el));
    append($$anchor, fragment);
    return pop($$exports);
  }
  delegate(["click"]);
  create_custom_element(
    Popover,
    {
      anchor: {},
      children: {},
      closeLabel: {},
      display: {},
      backdrop: {},
      onClickOutside: {},
      onClickOutsideDelay: {},
      onClose: {},
      placement: {},
      updateUISignal: {},
      variant: {}
    },
    [],
    [],
    { mode: "open" }
  );
  class RequestError extends Error {
    name = "RequestError";
  }
  function bufferToHex(buffer) {
    return Array.from(new Uint8Array(buffer)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  function injectCss(css2, id = "altcha-css", nonce) {
    if (typeof document !== "undefined" && document && !document.getElementById(id)) {
      const style = document.createElement("style");
      style.id = id;
      style.textContent = css2;
      const resolvedNonce = document.currentScript?.nonce ?? document.querySelector('meta[name="csp-nonce"]')?.content;
      if (resolvedNonce) {
        style.nonce = resolvedNonce;
      }
      document.head.appendChild(style);
    }
  }
  Object.values(HmacAlgorithm);
  async function solveChallengeWorkers(options) {
    const {
      challenge,
      concurrency = navigator.hardwareConcurrency,
      controller = new AbortController(),
      createWorker,
      onOutOfMemory = (c) => c > 1 ? Math.floor(c / 2) : 0,
      counterMode,
      timeout
    } = options;
    const workersConcurrency = Math.min(16, Math.max(1, concurrency));
    const workersInstances = [];
    const terminate = () => {
      for (const worker of workersInstances) {
        worker.terminate();
      }
    };
    for (let i = 0; i < workersConcurrency; i++) {
      workersInstances.push(await createWorker(challenge.parameters.algorithm));
    }
    let solution = null;
    try {
      solution = await Promise.race(
        workersInstances.map((worker, i) => {
          controller.signal.addEventListener("abort", () => {
            worker.postMessage({ type: "abort" });
          });
          return new Promise((resolve, reject) => {
            worker.addEventListener("error", (err) => {
              reject(err);
            });
            worker.addEventListener("message", (message) => {
              if (message.data) {
                for (const w of workersInstances) {
                  if (w !== worker) {
                    w.postMessage({ type: "abort" });
                  }
                }
                if (message.data.error) {
                  return reject(new Error(message.data.error));
                }
              }
              resolve(message.data);
            });
            worker.postMessage({
              challenge,
              counterMode,
              counterStart: i,
              counterStep: workersConcurrency,
              timeout,
              type: "work"
            });
          });
        })
      );
    } catch (err) {
      const isOOM = err instanceof Error && !!err?.message?.includes("Out of memory");
      if (isOOM) {
        if (onOutOfMemory) {
          terminate();
          const retryConcurrency = onOutOfMemory(workersConcurrency);
          if (retryConcurrency) {
            return solveChallengeWorkers({
              ...options,
              challenge,
              controller,
              concurrency: retryConcurrency,
              createWorker
            });
          }
        }
      }
      throw err;
    } finally {
      terminate();
    }
    if (controller.signal.aborted) {
      return null;
    }
    return solution || null;
  }
  class Collector {
    TAG_CODES = {
      INPUT: 1,
      TEXTAREA: 2,
      SELECT: 3,
      BUTTON: 4,
      A: 5,
      DETAILS: 6,
      SUMMARY: 7,
      IFRAME: 8,
      VIDEO: 9,
      AUDIO: 10
    };
    POINTER_TYPES = {
      mouse: 0,
      pen: 1,
      touch: 2
    };
    maxSamples;
    sampleInterval;
    target;
    focusStartTime = 0;
    focusInteraction = 0;
    focusInteractionTimer;
    lastPointerSample = 0;
    lastTouchSample = 0;
    lastScrollSample = 0;
    pendingClick = null;
    keysDown = /* @__PURE__ */ new Map();
    /** Raw (unthrottled) non-touch pointermove timestamps, newest last */
    moveTimes = [];
    untrusted = 0;
    click = [];
    focus = [];
    key = [];
    pointer = [];
    scroll = [];
    touch = [];
    markTime = null;
    markUntrusted = 0;
    constructor(options = {}) {
      const { maxSamples = 60, sampleInterval = 50, target = window } = options;
      this.maxSamples = maxSamples;
      this.sampleInterval = sampleInterval;
      this.target = target;
      this.attach();
    }
    destroy() {
      const o = { capture: true };
      this.target.removeEventListener("focusin", this.onFocus, o);
      this.target.removeEventListener("keydown", this.onKeyDown, o);
      this.target.removeEventListener("keyup", this.onKeyUp, o);
      this.target.removeEventListener("pointerdown", this.onPointerDown, o);
      this.target.removeEventListener("pointerup", this.onPointerUp, o);
      this.target.removeEventListener("pointermove", this.onPointer, o);
      this.target.removeEventListener("scroll", this.onScroll, o);
      this.target.removeEventListener("touchmove", this.onTouchMove, o);
    }
    export() {
      return {
        click: this.click,
        focus: this.focus,
        key: this.key,
        maxTouchPoints: navigator.maxTouchPoints || 0,
        pointer: this.pointer,
        scroll: this.scroll,
        time: Date.now(),
        touch: this.touch,
        untrusted: this.untrusted,
        v: 2,
        webdriver: navigator.webdriver === true
      };
    }
    /** Starts the window of `exportSinceMark()`; collected samples are kept. */
    mark() {
      this.markTime = performance.now();
      this.markUntrusted = this.untrusted;
    }
    /** Same shape as `export()`, limited to samples collected since the latest `mark()`. */
    exportSinceMark() {
      const data = this.export();
      const since = this.markTime;
      if (since === null) {
        return data;
      }
      const focus = this.focus.filter((s) => this.focusStartTime + s[0] >= since);
      const first = focus[0]?.[0] ?? 0;
      return {
        ...data,
        click: this.click.filter((s) => s[2] >= since),
        focus: focus.map((s) => [s[0] - first, s[1], s[2], s[3]]),
        key: this.key.filter((s) => s[0] >= since),
        pointer: this.pointer.filter((s) => s[2] >= since),
        scroll: this.scroll.filter((s) => s[1] >= since),
        touch: this.touch.filter((s) => s[2] >= since),
        untrusted: this.untrusted - this.markUntrusted
      };
    }
    attach() {
      const o = { passive: true, capture: true };
      this.target.addEventListener("focusin", this.onFocus, o);
      this.target.addEventListener("keydown", this.onKeyDown, o);
      this.target.addEventListener("keyup", this.onKeyUp, o);
      this.target.addEventListener("pointerdown", this.onPointerDown, o);
      this.target.addEventListener("pointerup", this.onPointerUp, o);
      this.target.addEventListener("pointermove", this.onPointer, o);
      this.target.addEventListener("scroll", this.onScroll, o);
      this.target.addEventListener("touchmove", this.onTouchMove, o);
    }
    evict(buffer) {
      if (buffer.length > this.maxSamples) {
        buffer.splice(0, buffer.length - this.maxSamples);
      }
    }
    onFocus = (e) => {
      if (!e.isTrusted) {
        this.untrusted++;
        return;
      }
      if (this.focusInteraction === 2) {
        return;
      }
      const el = e.target;
      if (!(el instanceof Element)) {
        return;
      }
      const now = performance.now();
      if (this.focusStartTime === 0) {
        this.focusStartTime = now;
      }
      this.focus.push([
        Math.round(now - this.focusStartTime),
        el.tabIndex,
        this.TAG_CODES[el.tagName] ?? 0,
        this.focusInteraction ? 1 : 0
      ]);
      this.evict(this.focus);
    };
    setInteraction(kind) {
      this.focusInteraction = kind;
      clearTimeout(this.focusInteractionTimer);
      this.focusInteractionTimer = setTimeout(() => {
        this.focusInteraction = 0;
      }, 100);
    }
    onKeyDown = (e) => {
      if (!e.isTrusted) {
        this.untrusted++;
        return;
      }
      this.setInteraction(1);
      if (e.repeat) {
        return;
      }
      const now = e.timeStamp || performance.now();
      const sample = [Math.round(now), -1];
      this.key.push(sample);
      this.evict(this.key);
      this.keysDown.set(e.code, { sample, down: now });
    };
    onKeyUp = (e) => {
      if (!e.isTrusted) {
        this.untrusted++;
        return;
      }
      const pending = this.keysDown.get(e.code);
      if (pending) {
        const now = e.timeStamp || performance.now();
        pending.sample[1] = Math.round(now - pending.down);
        this.keysDown.delete(e.code);
      }
    };
    onPointerDown = (e) => {
      if (!e.isTrusted) {
        this.untrusted++;
        return;
      }
      this.setInteraction(2);
      const now = e.timeStamp || performance.now();
      const rect = e.target instanceof Element ? e.target.getBoundingClientRect() : null;
      let moves = 0;
      for (const t of this.moveTimes) {
        if (t >= now - 500 && t < now) {
          moves++;
        }
      }
      const sample = [
        Math.round(e.clientX),
        Math.round(e.clientY),
        Math.round(now),
        -1,
        rect ? Math.round(e.clientX - (rect.left + rect.width / 2)) : 0,
        rect ? Math.round(e.clientY - (rect.top + rect.height / 2)) : 0,
        this.POINTER_TYPES[e.pointerType] ?? 3,
        moves
      ];
      this.click.push(sample);
      this.evict(this.click);
      this.pendingClick = { sample, down: now };
    };
    onPointerUp = (e) => {
      if (!e.isTrusted) {
        this.untrusted++;
        return;
      }
      if (this.pendingClick) {
        const now = e.timeStamp || performance.now();
        this.pendingClick.sample[3] = Math.round(now - this.pendingClick.down);
        this.pendingClick = null;
      }
    };
    onPointer = (e) => {
      if (!e.isTrusted) {
        this.untrusted++;
        return;
      }
      if (e.pointerType === "touch") {
        return;
      }
      const now = e.timeStamp || performance.now();
      this.moveTimes.push(now);
      if (this.moveTimes.length > 32) {
        this.moveTimes.shift();
      }
      if (now - this.lastPointerSample >= this.sampleInterval) {
        this.pointer.push([Math.round(e.clientX), Math.round(e.clientY), Math.round(now)]);
        this.lastPointerSample = now;
        this.evict(this.pointer);
      }
    };
    onScroll = (e) => {
      if (!e.isTrusted) {
        this.untrusted++;
        return;
      }
      const now = performance.now();
      if (now - this.lastScrollSample < this.sampleInterval) {
        return;
      }
      this.scroll.push([Math.round(window.scrollY), Math.round(now)]);
      this.lastScrollSample = now;
      this.evict(this.scroll);
    };
    onTouchMove = (e) => {
      if (!e.isTrusted) {
        this.untrusted++;
        return;
      }
      const now = e.timeStamp || performance.now();
      const t = e.touches[0];
      if (!t) {
        return;
      }
      if (now - this.lastTouchSample >= this.sampleInterval) {
        this.touch.push([
          Math.round(t.clientX),
          Math.round(t.clientY),
          Math.round(now),
          Math.round(t.force * 1e3) / 1e3,
          Math.round(t.radiusX || 0),
          Math.round(t.radiusY || 0)
        ]);
        this.lastTouchSample = now;
        this.evict(this.touch);
      }
    };
  }
  var root_1 = /* @__PURE__ */ from_html(`<div class="altcha-overlay-backdrop" data-backdrop=""></div>`);
  var root_2 = /* @__PURE__ */ from_html(`<div class="altcha-overlay-content"></div>`);
  var root_3 = /* @__PURE__ */ from_html(`<button type="button" class="altcha-overlay-close">&times;</button> <!>`, 1);
  var root_4 = /* @__PURE__ */ from_html(`<div class="altcha-floating-arrow"></div>`);
  var root_5 = /* @__PURE__ */ from_html(`<input type="hidden"/>`);
  var root_6 = /* @__PURE__ */ from_html(`<div class="altcha-error">Secure context (HTTPS) required.</div>`);
  var root_7 = /* @__PURE__ */ from_html(`<div class="altcha-error"> </div>`);
  var root_8 = /* @__PURE__ */ from_html(`<!> <!>`, 1);
  var root_9 = /* @__PURE__ */ from_html(`<!> <div class="altcha"><!> <div class="altcha-main"><div><div class="altcha-checkbox-wrap"><!> <label><!></label></div> <!></div> <!> <!> <!></div> <!></div>`, 1);
  function Widget($$anchor, $$props) {
    push($$props, true);
    const $altchaDefaults = () => store_get(altchaDefaults, "$altchaDefaults", $$stores);
    const $altchaI18nStore = () => store_get(altchaI18nStore, "$altchaI18nStore", $$stores);
    const [$$stores, $$cleanup] = setup_stores();
    const defaultServerVerificationFieldsSelector = 'input[type="text"]:not([data-no-spamfilter]), input[type="email"]:not([data-no-spamfilter]), textarea:not([data-no-spamfilter])';
    const submitButtonSelector = 'input[type="submit"], button[type="submit"], button:not([type="button"]):not([type="reset"])';
    const rtlLanguages = ["ar", "fa", "he", "ur"];
    const { isSecureContext } = globalThis;
    const { store: altchaDefaults } = globalThis.$altcha.defaults;
    const hardwareConcurrency = navigator.hardwareConcurrency || 2;
    const deviceMemory = navigator.deviceMemory || 0;
    const defaultWorkers = deviceMemory && deviceMemory <= 4 ? Math.min(4, hardwareConcurrency) : hardwareConcurrency;
    const altchaI18nStore = globalThis.$altcha.i18n.store;
    const instance = $$props.$$host;
    const dispatch = (event2, detail) => {
      tick().then(() => {
        instance?.dispatchEvent(new CustomEvent(event2, { detail }));
      });
    };
    let hisCollector = null;
    let baseUrl = /* @__PURE__ */ state(proxy(new URL(location.origin)));
    let checked = /* @__PURE__ */ state(false);
    let codeChallenge = /* @__PURE__ */ state(null);
    let currentController = /* @__PURE__ */ state(null);
    let currentDisplay = /* @__PURE__ */ state(null);
    let currentState = /* @__PURE__ */ state(proxy(State.UNVERIFIED));
    let elAnchorArrow = /* @__PURE__ */ state(void 0);
    let elFloatingAnchor = /* @__PURE__ */ state(void 0);
    let elForm = /* @__PURE__ */ state(null);
    let elRoot = /* @__PURE__ */ state(void 0);
    let elSubmitter = /* @__PURE__ */ state(null);
    let submitOnVerified = false;
    let error = /* @__PURE__ */ state(null);
    let errorMessage = /* @__PURE__ */ state(null);
    let expirationTimeout = /* @__PURE__ */ state(null);
    let payload = /* @__PURE__ */ state(null);
    let plugins = /* @__PURE__ */ state(proxy([]));
    let updateUISignal = /* @__PURE__ */ state(0);
    let userConfig = /* @__PURE__ */ state(proxy({}));
    let visible = /* @__PURE__ */ state(true);
    const config = /* @__PURE__ */ user_derived(() => ({
      fetch: (input, init) => fetch(input, init),
      audioChallengeLanguage: "",
      auto: "off",
      barPlacement: "bottom",
      challenge: "",
      codeChallenge: null,
      codeChallengeButtonsPlacement: "end",
      codeChallengeDisplay: "standard",
      credentials: null,
      debug: false,
      disableAutoFocus: false,
      display: "standard",
      floatingAnchor: "",
      floatingOffset: 8,
      floatingPersist: false,
      floatingPlacement: "auto",
      formatError: null,
      hideFooter: false,
      hideLogo: false,
      humanInteractionSignature: true,
      language: "",
      mockError: false,
      minDuration: 500,
      overlayContent: "",
      name: "altcha",
      popoverPlacement: "auto",
      retryOnOutOfMemoryError: true,
      setCookie: null,
      serverVerificationFields: false,
      serverVerificationFieldNames: [],
      serverVerificationFieldsSelector: defaultServerVerificationFieldsSelector,
      serverVerificationTimeZone: false,
      test: false,
      timeout: 9e4,
      type: "checkbox",
      validationMessage: "",
      verifyFunction: null,
      verifyUrl: "",
      workers: defaultWorkers,
      ...$altchaDefaults(),
      ...get$1(userConfig)
    }));
    const checkboxId = /* @__PURE__ */ user_derived(() => `altcha-checkbox-${$$props.id || Math.floor(Math.random() * 1e12).toString(16)}`);
    const codeChallengeTitleId = `altcha-code-challenge-title-${Math.floor(Math.random() * 1e12).toString(16)}`;
    const CheckboxComponent = /* @__PURE__ */ user_derived(() => getCheckboxComponent(get$1(config).type));
    const auto = /* @__PURE__ */ user_derived(() => get$1(config).auto);
    const loading = /* @__PURE__ */ user_derived(() => get$1(currentState) === State.VERIFYING);
    const showFooter = /* @__PURE__ */ user_derived(() => !get$1(config).hideFooter);
    const showLogo = /* @__PURE__ */ user_derived(() => !get$1(config).hideLogo && get$1(config).display !== "bar");
    const locale = /* @__PURE__ */ user_derived(() => getI18nStrings($altchaI18nStore(), [
      get$1(config).language,
      document.documentElement.lang,
      ...navigator.languages
    ]));
    const dir = /* @__PURE__ */ user_derived(() => rtlLanguages.includes(get$1(locale).language) ? "rtl" : void 0);
    const strings = /* @__PURE__ */ user_derived(() => ({ ...get$1(locale).strings }));
    const codeChallengeAudioUrl = /* @__PURE__ */ user_derived(() => get$1(codeChallenge)?.audio?.match(/^(https?:)?\//) ? getUrl(get$1(codeChallenge).audio, get$1(baseUrl), {
      language: get$1(config).audioChallengeLanguage || get$1(locale).language
    }).toString() : get$1(codeChallenge)?.audio);
    const codeChallengeImageUrl = /* @__PURE__ */ user_derived(() => get$1(codeChallenge)?.image?.match(/^(https?:)?\//) ? getUrl(get$1(codeChallenge).image, get$1(baseUrl)) : get$1(codeChallenge)?.image);
    user_effect(() => {
      configure({
        auto: $$props.auto,
        challenge: $$props.challenge,
        display: $$props.display,
        language: $$props.language,
        name: $$props.name,
        type: $$props.type,
        workers: $$props.workers
      });
    });
    user_effect(() => {
      if ($$props.theme) {
        instance?.setAttribute("theme", $$props.theme);
      } else {
        instance?.removeAttribute("theme");
      }
    });
    user_effect(() => {
      if ($$props.configuration) {
        try {
          configure(JSON.parse($$props.configuration));
        } catch {
          log("unable to parse the `configuration` attribute (JSON expected)");
        }
      }
    });
    user_effect(() => {
      if (get$1(currentDisplay) !== get$1(config).display) {
        setDisplay(get$1(config).display);
      }
    });
    user_effect(() => {
      if (get$1(checked) && get$1(currentState) === State.VERIFYING) {
        set(checked, false);
      }
    });
    user_effect(() => {
      if (!get$1(checked) && get$1(currentState) === State.VERIFIED) {
        set(checked, true);
      }
    });
    user_effect(() => {
      if (!get$1(checked)) {
        const checkbox = getCheckboxElement();
        if (checkbox && checkbox.checked) {
          checkbox.checked = false;
        }
      }
    });
    user_effect(() => {
      if (get$1(currentState) === State.VERIFIED) {
        getCheckboxElement()?.setCustomValidity("");
      }
    });
    user_effect(() => {
      if (get$1(auto) === "onload") {
        const tm = setTimeout(
          () => {
            verify();
          },
          10
        );
        return () => {
          if (tm) {
            clearTimeout(tm);
          }
        };
      }
    });
    user_effect(() => {
      if (get$1(error)) {
        log("error:", get$1(error));
      }
    });
    user_effect(() => {
      if (get$1(payload) && get$1(config).setCookie) {
        setCookie(get$1(payload), get$1(config).setCookie);
      }
    });
    onMount(() => {
      log("mounted", "3.9.1");
      if (instance) {
        globalThis.$altcha.instances.add(instance);
      }
      set(elForm, resolveForm(), true);
      get$1(elForm)?.addEventListener("reset", onFormReset);
      get$1(elForm)?.addEventListener("submit", onFormSubmit, { capture: true });
      document.addEventListener("focusin", onFormFocusIn);
      activatePlugins();
      if (get$1(config).humanInteractionSignature) {
        log("human interaction signature enabled");
        hisCollector = new Collector();
      }
      dispatch("load");
      if (!isSecureContext) {
        log("secure context (HTTPS) required");
      }
      return () => {
        destroyPlugins();
        if (instance) {
          globalThis.$altcha.instances.delete(instance);
        }
        if (get$1(expirationTimeout)) {
          clearTimeout(get$1(expirationTimeout));
        }
        get$1(elForm)?.removeEventListener("reset", onFormReset);
        get$1(elForm)?.removeEventListener("submit", onFormSubmit, { capture: true });
        document.removeEventListener("focusin", onFormFocusIn);
        hisCollector?.destroy();
      };
    });
    function activatePlugins() {
      set(plugins, [...globalThis.$altcha.plugins].map((PluginCls) => new PluginCls(instance)), true);
      log("activating plugins", get$1(plugins).map((plugin) => plugin.constructor.name));
      for (const plugin of get$1(plugins)) {
        plugin.activate();
      }
    }
    async function callHook(hook, ...args) {
      let result = void 0;
      for (const plugin of get$1(plugins)) {
        result = await plugin[hook].call(plugin, ...args);
      }
      return result;
    }
    function destroyPlugins() {
      for (const plugin of get$1(plugins)) {
        plugin.destroy();
      }
    }
    function createChallengeFromV1(challenge) {
      const [_, queryParams] = challenge.salt.split("?");
      const data = {};
      if (queryParams) {
        try {
          Object.assign(data, Object.fromEntries(new URLSearchParams(queryParams).entries()));
        } catch {
        }
      }
      const result = {
        codeChallenge: challenge.codeChallenge,
        parameters: {
          algorithm: challenge.algorithm,
          cost: 1,
          data,
          expiresAt: data?.expires ? parseInt(data.expires, 10) : void 0,
          keyLength: challenge.algorithm === "SHA-512" ? 64 : challenge.algorithm === "SHA-384" ? 48 : 32,
          nonce: bufferToHex(new TextEncoder().encode(challenge.salt)),
          keyPrefix: challenge.challenge,
          salt: ""
        },
        signature: challenge.signature
      };
      Object.defineProperties(result, {
        _originalSalt: { enumerable: false, value: challenge.salt, writable: false },
        _version: { enumerable: false, value: 1, writable: false }
      });
      return result;
    }
    function createPayloadV1(challenge, solution) {
      return {
        algorithm: challenge.parameters.algorithm,
        challenge: challenge.parameters.keyPrefix,
        number: solution.counter,
        salt: "_originalSalt" in challenge ? challenge._originalSalt : challenge.parameters.nonce,
        signature: challenge.signature,
        took: solution.time || 0
      };
    }
    async function delay(ms) {
      await new Promise((resolve) => setTimeout(resolve, ms));
    }
    async function fetchChallenge(source2 = get$1(config).challenge, requestOptions) {
      const hook = await callHook("onFetchChallenge", source2);
      let challenge = null;
      if (hook !== void 0) {
        return hook;
      }
      if (typeof source2 === "string") {
        if (source2.startsWith("{")) {
          log("parsing JSON challenge");
          try {
            challenge = JSON.parse(source2);
          } catch {
            throw new Error(`Unable to parse JSON challenge.`);
          }
        } else {
          log("fetching challenge from", requestOptions?.method || "GET", source2);
          set(baseUrl, new URL(source2, location.origin), true);
          const { headers, json } = await requestJson(source2, {
            credentials: get$1(config).credentials || void 0,
            ...requestOptions
          });
          const configHeader = headers.get("x-altcha-config");
          if (configHeader) {
            processConfigHeader(configHeader);
          }
          if (json && "his" in json && json.his) {
            log("requested HIS");
            if (!hisCollector) {
              throw new Error("Server requested HIS data but collector is disabled.");
            }
            const his = hisCollector.export();
            hisCollector.mark();
            return fetchChallenge(getUrl(json.his.url, get$1(baseUrl)), {
              body: JSON.stringify({ his }),
              headers: { "content-type": "application/json" },
              method: "POST"
            });
          }
          if (json && "hisResult" in json && json.hisResult) {
            log("HIS result", json.hisResult);
          }
          challenge = json;
        }
      } else if (source2 && typeof source2 === "object") {
        try {
          challenge = JSON.parse(JSON.stringify(source2));
        } catch {
          throw new Error(`Unable to parse JSON challenge.`);
        }
      }
      if (isChallengeV1(challenge)) {
        challenge = createChallengeFromV1(challenge);
      }
      if (!isChallengeValid(challenge)) {
        throw new Error(`Challenge validation failed.`);
      }
      return challenge;
    }
    function isChallengeV1(challenge) {
      return challenge !== null && typeof challenge === "object" && "challenge" in challenge;
    }
    function isChallengeValid(challenge) {
      return !!challenge && typeof challenge === "object" && "parameters" in challenge && !!challenge.parameters && typeof challenge.parameters === "object" && "algorithm" in challenge.parameters && "nonce" in challenge.parameters && "salt" in challenge.parameters && "keyPrefix" in challenge.parameters;
    }
    function getCheckboxElement() {
      return document.getElementById(get$1(checkboxId));
    }
    function getCheckboxComponent(type) {
      switch (type) {
        case "checkbox":
          return Checkbox;
        case "switch":
          return Switch;
        case "native":
        default:
          return CheckboxNative;
      }
    }
    function getI18nStrings(i18n2, languages) {
      const codes = Object.keys(i18n2).map((code) => code.toLowerCase());
      let language = languages.reduce(
        (acc, lang) => {
          lang = lang.toLowerCase();
          return acc || (i18n2[lang] ? lang : null) || codes.find((code) => lang.split("-")[0] === code.split("-")[0]) || null;
        },
        null
      );
      if (!i18n2[language || ""]) {
        language = "en";
      }
      return { language, strings: i18n2[language] };
    }
    function getPlacement(display) {
      switch (display) {
        case "bar":
          return get$1(config).barPlacement || "bottom";
        case "floating":
          return get$1(config).floatingPlacement || "auto";
        default:
          return void 0;
      }
    }
    function resolveForm() {
      if ($$props.form) {
        const root2 = instance?.getRootNode();
        const el = root2?.getElementById?.($$props.form);
        return el instanceof HTMLFormElement ? el : null;
      }
      return get$1(elRoot)?.closest("form") ?? null;
    }
    function getFormElements(selector) {
      return get$1(elForm) ? Array.from(get$1(elForm).elements).filter((el) => el.matches(selector)) : [];
    }
    function getTextFields() {
      const names = get$1(config).serverVerificationFieldNames;
      const selector = names?.length ? names.map((name) => `[name="${CSS.escape(name)}"]`).join(", ") : get$1(config).serverVerificationFieldsSelector;
      if (!selector) {
        return {};
      }
      const elInputs = getFormElements(selector);
      return elInputs.reduce(
        (acc, el) => {
          const name = el.name;
          const value = el.value;
          if (name && value) {
            acc[name] = /\n/.test(value) ? value.replace(/\r?\n/g, "\r\n") : value;
          }
          return acc;
        },
        {}
      );
    }
    function getTimeZone() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone;
      } catch {
      }
      return void 0;
    }
    function getUrl(uri, baseUrl2, params) {
      const result = new URL(uri, baseUrl2);
      if (!result.search) {
        result.search = baseUrl2.search;
      }
      if (params) {
        for (const key2 in params) {
          if (params[key2] !== void 0 && params[key2] !== null) {
            result.searchParams.set(key2, params[key2]);
          }
        }
      }
      return result.toString();
    }
    function onCheckboxChange(ev) {
      if (!get$1(checked) && ev.currentTarget.checked) {
        ev.preventDefault();
        ev.currentTarget.checked = false;
        if (get$1(currentState) !== State.VERIFYING) {
          verify();
        }
      } else if (!ev.currentTarget.checked) {
        ev.preventDefault();
        reset$1();
      }
    }
    function onCheckboxClick(ev) {
      ev.currentTarget.focus();
    }
    function onCheckboxInvalid(ev) {
      if (get$1(currentState) === State.VERIFYING) {
        ev.currentTarget.setCustomValidity(get$1(strings).waitAlert);
      } else if (get$1(config).validationMessage) {
        ev.currentTarget.setCustomValidity(get$1(config).validationMessage);
      }
    }
    function onCloseClick() {
      setDisplay(get$1(config).display);
      reset$1();
    }
    function onDocumentScroll() {
      updateUI();
    }
    function onDocumentClick(ev) {
      const target = ev.target;
      if (get$1(config).display === "floating" && target && !instance?.contains(target) && !target.hasAttribute("data-backdrop") && !target.closest("[data-popover]") && get$1(currentState) !== State.VERIFIED && !get$1(config).floatingPersist) {
        hide();
      }
    }
    function onFormFocusIn(ev) {
      const target = ev.target;
      if (get$1(auto) === "onfocus" && get$1(currentState) === State.UNVERIFIED && get$1(elForm) && target instanceof Element && (get$1(elForm).contains(target) || target.form === get$1(elForm))) {
        verify();
      }
    }
    function onFormReset() {
      setDisplay(get$1(config).display);
      reset$1();
    }
    function onFormSubmit(ev) {
      const target = ev.target;
      if (target?.getAttribute("data-code-challenge") === "true") {
        return;
      }
      if (get$1(auto) === "onsubmit" && get$1(currentState) === State.UNVERIFIED) {
        ev.preventDefault();
        ev.stopPropagation();
        set(elSubmitter, ev.submitter, true);
        submitOnVerified = true;
        show();
        verify().then((result) => {
          if (result && !get$1(codeChallenge)) {
            submitIfRequested();
          }
        });
      }
    }
    function submitIfRequested() {
      if (submitOnVerified) {
        submitOnVerified = false;
        tick().then(() => {
          requestSubmit(get$1(elSubmitter));
        });
      }
    }
    function onWindowPageshow(ev) {
      if (ev.persisted) {
        setDisplay(get$1(config).display);
        reset$1();
      }
    }
    function onWindowResize() {
      updateUI();
    }
    function processConfigHeader(jsonConfig) {
      try {
        const json = JSON.parse(jsonConfig);
        if (json && typeof json === "object") {
          configure({
            // Backward compatibility mappings
            serverVerificationFields: json?.sentinel?.fields,
            serverVerificationTimeZone: json?.sentinel?.timeZone,
            verifyUrl: json.verifyurl,
            ...json
          });
        }
      } catch (err) {
        log("unable to configure from x-altcha-config header", err);
      }
    }
    function repositionFloating(viewportOffset = 20) {
      if (!get$1(elRoot)) {
        return;
      }
      const floatingPlacement = get$1(config).floatingPlacement;
      if (!get$1(elFloatingAnchor)) {
        set(
          elFloatingAnchor,
          (get$1(config).floatingAnchor instanceof HTMLElement ? get$1(config).floatingAnchor : get$1(config).floatingAnchor ? document.querySelector(get$1(config).floatingAnchor) : getFormElements(submitButtonSelector)[0]) || get$1(elForm),
          true
        );
        if (!get$1(elFloatingAnchor)) {
          log("unable to find floating anchor element");
          return;
        }
      }
      const offsetY = parseInt(get$1(config).floatingOffset, 10) || 12;
      const anchorBoundry = get$1(elFloatingAnchor).getBoundingClientRect();
      const elBoundary = get$1(elRoot).getBoundingClientRect();
      const docHeight = document.documentElement.clientHeight;
      const docWidth = document.documentElement.clientWidth;
      const showOnTop = !floatingPlacement || floatingPlacement === "auto" ? anchorBoundry.bottom + elBoundary.height + offsetY + viewportOffset > docHeight : floatingPlacement === "top";
      const left = Math.max(viewportOffset, Math.min(docWidth - viewportOffset - elBoundary.width, anchorBoundry.left + anchorBoundry.width / 2 - elBoundary.width / 2));
      get$1(elRoot).style.setProperty("--altcha-floating-left", `${left}px`);
      get$1(elRoot).style.setProperty("--altcha-floating-top", showOnTop ? `${anchorBoundry.top - (elBoundary.height + offsetY)}px` : `${anchorBoundry.bottom + offsetY}px`);
      get$1(elRoot).setAttribute("data-floating-position", showOnTop ? "top" : "bottom");
      if (get$1(elAnchorArrow)) {
        const anchorArrowBoundry = get$1(elAnchorArrow).getBoundingClientRect();
        get$1(elAnchorArrow).style.left = anchorBoundry.left - left + anchorBoundry.width / 2 - anchorArrowBoundry.width / 2 + "px";
      }
    }
    async function requestServerVerification(verificationPayload, code) {
      const hook = await callHook("onRequestServerVerification", verificationPayload, code);
      if (hook !== void 0) {
        return hook;
      }
      log("requesting server verification from", get$1(config).verifyUrl);
      if (!get$1(config).verifyUrl) {
        throw new Error(`Parameter verifyUrl must be set for server verification.`);
      }
      const { json } = await requestJson(getUrl(get$1(config).verifyUrl, get$1(baseUrl)), {
        body: JSON.stringify({
          code,
          fields: get$1(config).serverVerificationFields ? getTextFields() : void 0,
          his: get$1(codeChallenge)?.his && hisCollector ? hisCollector.exportSinceMark() : void 0,
          payload: verificationPayload,
          timeZone: get$1(config).serverVerificationTimeZone ? getTimeZone() : void 0
        }),
        credentials: get$1(config).credentials || void 0,
        headers: { "Content-Type": "application/json" },
        method: "POST"
      });
      if (json && typeof json === "object" && "payload" in json && !!json.payload) {
        dispatch("serververification", json);
      }
      return json;
    }
    function requestSubmit(submitter) {
      if (get$1(elForm) && "requestSubmit" in get$1(elForm)) {
        get$1(elForm).requestSubmit(submitter);
      } else if (get$1(elForm)?.reportValidity()) {
        if (submitter) {
          submitter.click();
        } else {
          get$1(elForm).submit();
        }
      }
    }
    function setCookie(value, options = {}) {
      const {
        domain,
        name = get$1(config).name,
        maxAge,
        path,
        sameSite,
        secure
      } = options;
      let cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;
      if (domain) cookie += `; Domain=${domain}`;
      if (maxAge != null) cookie += `; Max-Age=${maxAge}`;
      if (path) cookie += `; Path=${path}`;
      if (sameSite) cookie += `; SameSite=${sameSite}`;
      if (secure) cookie += `; Secure`;
      document.cookie = cookie;
    }
    function setDisplay(value) {
      switch (value) {
        case "bar":
        case "floating":
        case "overlay":
          hide();
          if (!get$1(auto) || get$1(auto) === "off") {
            get$1(userConfig).auto = "onsubmit";
          }
          break;
        case "standard":
          show();
      }
      if (get$1(currentDisplay) !== value) {
        set(currentDisplay, value, true);
      }
    }
    function setChallengeExpiration(expiresAt) {
      if (get$1(expirationTimeout)) {
        clearTimeout(get$1(expirationTimeout));
      }
      const onExpired = () => {
        if (get$1(currentState) !== State.UNVERIFIED) {
          set(checked, false);
          setState(State.EXPIRED);
        } else {
          reset$1();
        }
        dispatch("expired");
      };
      const duration = expiresAt * 1e3 - Date.now();
      if (duration >= 1) {
        set(expirationTimeout, setTimeout(onExpired, duration), true);
      } else {
        onExpired();
      }
    }
    async function requestJson(url, init) {
      try {
        const resp = await get$1(config).fetch(url, init);
        await validateResponse(resp);
        return { headers: resp.headers, json: await resp.json() };
      } catch (err) {
        throw new RequestError(err instanceof Error ? err.message : String(err));
      }
    }
    async function validateResponse(resp) {
      if (resp.status >= 400) {
        if (resp.headers.get("content-type")?.includes("/json")) {
          let json;
          try {
            json = await resp.json();
          } catch {
          }
          if (json && "error" in json) {
            throw new Error(`Server responded with ${resp.status} - ${json.error}`);
          }
        }
        throw new Error(`Server responded with ${resp.status}.`);
      }
      const contentType = resp.headers.get("content-type");
      if (!contentType || !contentType.includes("/json")) {
        throw new Error(`Server responded with invalid content-type. Expected application/json, received ${contentType}.`);
      }
    }
    async function verifyServer(code) {
      if (!get$1(payload)) {
        setError(new Error("Cannot verify code challenge without PoW payload."));
        return;
      }
      setState(State.VERIFYING);
      let result = null;
      if (get$1(config).verifyUrl) {
        result = await requestServerVerification(get$1(payload), code);
      } else if (get$1(config).verifyFunction) {
        result = await get$1(config).verifyFunction(get$1(payload), code);
      } else {
        setError(new Error("Parameter verifyUrl or verifyFunction is required for code challenge verification."));
        return;
      }
      if (result?.payload) {
        set(payload, result.payload, true);
        log("server payload", get$1(payload));
      }
      if (result?.verified === true) {
        log("verified");
        setState(State.VERIFIED);
        dispatch("verified", { payload: get$1(payload) });
        submitIfRequested();
      } else {
        setError(new Error(result?.reason || "Verification failed."));
      }
      if (!get$1(config).disableAutoFocus) {
        getCheckboxElement()?.focus();
      }
    }
    function configure(newConfig) {
      Object.assign(get$1(userConfig), {
        ...Object.fromEntries(Object.entries(newConfig).filter(([_, value]) => value !== void 0))
      });
    }
    function getConfiguration() {
      return { ...get$1(config) };
    }
    function getState() {
      return get$1(currentState);
    }
    function hide() {
      set(visible, false);
    }
    function log(...args) {
      if (get$1(config).debug || args.some((a) => a instanceof Error)) {
        console[args[0] instanceof Error ? "error" : "log"]("ALTCHA", `[name=${get$1(config).name}]`, ...args);
      }
    }
    function reset$1(newState = State.UNVERIFIED, err = null) {
      set(checked, false);
      set(error, err, true);
      set(payload, null);
      if (get$1(currentController)) {
        get$1(currentController).abort();
      }
      if (get$1(expirationTimeout)) {
        clearTimeout(get$1(expirationTimeout));
        set(expirationTimeout, null);
      }
      setState(newState);
    }
    function setError(err) {
      const errObj = err instanceof Error ? err : new Error(String(err));
      setState(State.ERROR, String(errObj));
      if (get$1(config).formatError) {
        set(errorMessage, get$1(config).formatError(errObj) || null, true);
      } else if (errObj instanceof RequestError) {
        set(errorMessage, `Error: ${errObj.message}`);
      }
    }
    function setState(newState, err = null) {
      if (newState === State.UNVERIFIED || newState === State.ERROR || newState === State.EXPIRED) {
        submitOnVerified = false;
      }
      set(currentState, newState, true);
      set(error, err, true);
      set(errorMessage, null);
      dispatch("statechange", { payload: get$1(payload), state: get$1(currentState) });
    }
    function show() {
      set(visible, true);
      tick().then(() => {
        updateUI();
      });
    }
    function updateUI() {
      switch (get$1(config).display) {
        case "floating":
          return repositionFloating();
      }
      set(updateUISignal, get$1(updateUISignal) + 1);
    }
    async function verify(options = {}) {
      const {
        concurrency = Math.max(1, get$1(config).workers),
        controller = new AbortController(),
        minDuration = get$1(config).minDuration
      } = options;
      const start = performance.now();
      let challenge = null;
      let solution = null;
      let isChallengeV12 = false;
      const hook = await callHook("onVerify", options);
      if (hook !== void 0) {
        return hook;
      }
      reset$1(State.VERIFYING);
      set(currentController, controller, true);
      try {
        if (!isSecureContext) {
          throw new Error("Secure context (HTTPS) required.");
        }
        if (get$1(config).mockError) {
          throw new Error("Mock error.");
        }
        if (get$1(config).test) {
          log("running test mode with null challenge");
          await delay(Math.max(0, minDuration - (performance.now() - start)));
          if (get$1(currentController)?.signal.aborted) {
            reset$1();
            return null;
          }
          set(payload, btoa(JSON.stringify({ challenge: null, solution: null, test: true })), true);
          log("verified");
          setState(State.VERIFIED);
          dispatch("verified", { payload: get$1(payload) });
          return { payload: get$1(payload) };
        }
        challenge = await fetchChallenge();
        if (!challenge) {
          throw new Error("Failed to fetch challenge.");
        }
        log("challenge", challenge);
        if ("configuration" in challenge) {
          log("re-configuring from challenge", challenge.configuration);
          configure(challenge.configuration);
        }
        if (challenge.parameters.expiresAt) {
          setChallengeExpiration(challenge.parameters.expiresAt);
        }
        isChallengeV12 = "_version" in challenge && challenge._version === 1;
        const createWorker = globalThis.$altcha.algorithms.get(challenge.parameters.algorithm);
        if (!createWorker) {
          throw new Error(`Unsupported algorithm ${challenge.parameters.algorithm}.`);
        }
        solution = await solveChallengeWorkers({
          challenge,
          concurrency,
          controller,
          createWorker,
          counterMode: isChallengeV12 ? "string" : "uint32",
          onOutOfMemory: (c) => {
            log("out of memory error received");
            dispatch("outofmemory");
            if (get$1(config).retryOnOutOfMemoryError && c > 1) {
              const retryConcurrency = Math.floor(c / 2);
              log(`retrying with ${retryConcurrency} workers...`);
              return retryConcurrency;
            }
          },
          timeout: get$1(config).timeout
        });
        if (get$1(currentController)?.signal.aborted) {
          reset$1();
          return null;
        }
        if (!solution) {
          throw new Error("Failed to find solution.");
        }
        log("solution", solution);
        await delay(Math.max(0, minDuration - (performance.now() - start)));
        set(codeChallenge, challenge.codeChallenge || get$1(config).codeChallenge || null, true);
        if (isChallengeV12) {
          set(payload, btoa(JSON.stringify(createPayloadV1(challenge, solution))), true);
        } else {
          set(
            payload,
            btoa(JSON.stringify({
              challenge: {
                parameters: challenge.parameters,
                signature: challenge.signature
              },
              solution
            })),
            true
          );
        }
        if (get$1(codeChallenge)) {
          log("requesting code verification");
          setState(State.CODE);
          dispatch("codechallenge", { codeChallenge: get$1(codeChallenge) });
        } else if (get$1(config).verifyUrl || get$1(config).verifyFunction) {
          await verifyServer();
        } else {
          log("verified");
          setState(State.VERIFIED);
          dispatch("verified", { payload: get$1(payload) });
        }
      } catch (err) {
        log("verification failed", err);
        setError(err);
        return null;
      } finally {
        set(currentController, null);
      }
      return { challenge, payload: get$1(payload), solution };
    }
    var $$exports = {
      configure,
      getConfiguration,
      getState,
      hide,
      log,
      reset: reset$1,
      setState,
      show,
      updateUI,
      verify
    };
    var fragment = root_9();
    event("scroll", $document, onDocumentScroll);
    event("click", $document, onDocumentClick);
    event("pageshow", $window, onWindowPageshow);
    event("resize", $window, onWindowResize);
    var node = first_child(fragment);
    {
      var consequent = ($$anchor2) => {
        var div = root_1();
        append($$anchor2, div);
      };
      if_block(node, ($$render) => {
        if (get$1(config).display === "overlay" && get$1(visible)) $$render(consequent);
      });
    }
    var div_1 = sibling(node, 2);
    var node_1 = child(div_1);
    {
      var consequent_2 = ($$anchor2) => {
        var fragment_1 = root_3();
        var button = first_child(fragment_1);
        var node_2 = sibling(button, 2);
        {
          var consequent_1 = ($$anchor3) => {
            var div_2 = root_2();
            html(div_2, () => document.querySelector(get$1(config).overlayContent)?.innerHTML, true);
            reset(div_2);
            append($$anchor3, div_2);
          };
          if_block(node_2, ($$render) => {
            if (get$1(config).overlayContent) $$render(consequent_1);
          });
        }
        template_effect(() => set_attribute(button, "aria-label", get$1(strings).close));
        delegated("click", button, onCloseClick);
        append($$anchor2, fragment_1);
      };
      if_block(node_1, ($$render) => {
        if (get$1(config).display === "overlay" && get$1(visible)) $$render(consequent_2);
      });
    }
    var div_3 = sibling(node_1, 2);
    var div_4 = child(div_3);
    var div_5 = child(div_4);
    var node_3 = child(div_5);
    {
      let $0 = /* @__PURE__ */ user_derived(() => get$1(config).display === "standard" && get$1(auto) !== "onsubmit" || get$1(currentState) === State.VERIFYING);
      component(node_3, () => get$1(CheckboxComponent), ($$anchor2, CheckboxComponent_1) => {
        CheckboxComponent_1($$anchor2, {
          get id() {
            return get$1(checkboxId);
          },
          get form() {
            return $$props.form;
          },
          name: "",
          get required() {
            return get$1($0);
          },
          get loading() {
            return get$1(loading);
          },
          get checked() {
            return get$1(checked);
          },
          onchange: onCheckboxChange,
          onclick: onCheckboxClick,
          oninvalid: onCheckboxInvalid
        });
      });
    }
    var label = sibling(node_3, 2);
    var node_4 = child(label);
    {
      var consequent_3 = ($$anchor2) => {
        var text$1 = text();
        template_effect(() => set_text(text$1, get$1(strings).verificationRequired));
        append($$anchor2, text$1);
      };
      var consequent_4 = ($$anchor2) => {
        var text_1 = text();
        template_effect(() => set_text(text_1, get$1(strings).verifying));
        append($$anchor2, text_1);
      };
      var consequent_5 = ($$anchor2) => {
        var text_2 = text();
        template_effect(() => set_text(text_2, get$1(strings).verified));
        append($$anchor2, text_2);
      };
      var alternate = ($$anchor2) => {
        var text_3 = text();
        template_effect(() => set_text(text_3, get$1(strings).label));
        append($$anchor2, text_3);
      };
      if_block(node_4, ($$render) => {
        if (get$1(currentState) === State.CODE && get$1(codeChallenge)) $$render(consequent_3);
        else if (get$1(currentState) === State.VERIFYING) $$render(consequent_4, 1);
        else if (get$1(currentState) === State.VERIFIED) $$render(consequent_5, 2);
        else $$render(alternate, -1);
      });
    }
    reset(label);
    reset(div_5);
    var node_5 = sibling(div_5, 2);
    {
      var consequent_6 = ($$anchor2) => {
        {
          let $0 = /* @__PURE__ */ user_derived(() => !get$1(showFooter));
          Logo($$anchor2, {
            get link() {
              return get$1($0);
            },
            get strings() {
              return get$1(strings);
            }
          });
        }
      };
      if_block(node_5, ($$render) => {
        if (get$1(showLogo)) $$render(consequent_6);
      });
    }
    reset(div_4);
    var node_6 = sibling(div_4, 2);
    {
      var consequent_7 = ($$anchor2) => {
        {
          let $0 = /* @__PURE__ */ user_derived(() => get$1(config).display === "bar" && get$1(showLogo));
          Footer($$anchor2, {
            get logo() {
              return get$1($0);
            },
            get strings() {
              return get$1(strings);
            }
          });
        }
      };
      if_block(node_6, ($$render) => {
        if (get$1(showFooter)) $$render(consequent_7);
      });
    }
    var node_7 = sibling(node_6, 2);
    {
      var consequent_8 = ($$anchor2) => {
        var div_6 = root_4();
        bind_this(div_6, ($$value) => set(elAnchorArrow, $$value), () => get$1(elAnchorArrow));
        append($$anchor2, div_6);
      };
      if_block(node_7, ($$render) => {
        if (get$1(config).display === "floating") $$render(consequent_8);
      });
    }
    var node_8 = sibling(node_7, 2);
    {
      var consequent_9 = ($$anchor2) => {
        var input_1 = root_5();
        remove_input_defaults(input_1);
        template_effect(() => {
          set_attribute(input_1, "form", $$props.form);
          set_attribute(input_1, "name", get$1(config).name);
          set_value(input_1, get$1(payload));
        });
        append($$anchor2, input_1);
      };
      if_block(node_8, ($$render) => {
        if (!get$1(config).setCookie) $$render(consequent_9);
      });
    }
    reset(div_3);
    var node_9 = sibling(div_3, 2);
    {
      var consequent_12 = ($$anchor2) => {
        Popover($$anchor2, {
          get anchor() {
            return get$1(elRoot);
          },
          onClickOutside: () => {
            if (isSecureContext) {
              reset$1();
            }
          },
          get placement() {
            return get$1(config).popoverPlacement;
          },
          role: "alert",
          variant: "error",
          get dir() {
            return get$1(dir);
          },
          get updateUISignal() {
            return get$1(updateUISignal);
          },
          children: ($$anchor3, $$slotProps) => {
            var fragment_9 = comment();
            var node_10 = first_child(fragment_9);
            {
              var consequent_10 = ($$anchor4) => {
                var div_7 = root_6();
                append($$anchor4, div_7);
              };
              var consequent_11 = ($$anchor4) => {
                var div_8 = root_7();
                var text_4 = only_child(div_8, true);
                template_effect(() => set_text(text_4, get$1(strings).expired));
                append($$anchor4, div_8);
              };
              var alternate_1 = ($$anchor4) => {
                var div_9 = root_7();
                var text_5 = only_child(div_9, true);
                template_effect(() => {
                  set_attribute(div_9, "title", get$1(error));
                  set_text(text_5, get$1(errorMessage) || get$1(strings).error);
                });
                append($$anchor4, div_9);
              };
              if_block(node_10, ($$render) => {
                if (!get$1(error) && !isSecureContext) $$render(consequent_10);
                else if (!get$1(error) && get$1(currentState) === State.EXPIRED) $$render(consequent_11, 1);
                else $$render(alternate_1, -1);
              });
            }
            append($$anchor3, fragment_9);
          },
          $$slots: { default: true }
        });
      };
      var consequent_14 = ($$anchor2) => {
        var fragment_10 = comment();
        var node_11 = first_child(fragment_10);
        key(node_11, () => get$1(codeChallenge), ($$anchor3) => {
          {
            let $0 = /* @__PURE__ */ user_derived(() => get$1(config).codeChallengeDisplay !== "standard");
            let $1 = /* @__PURE__ */ user_derived(() => get$1(config).codeChallengeDisplay === "standard" ? get$1(strings).verificationRequired : void 0);
            let $2 = /* @__PURE__ */ user_derived(() => get$1(config).codeChallengeDisplay === "standard" ? void 0 : codeChallengeTitleId);
            Popover($$anchor3, {
              get anchor() {
                return get$1(elRoot);
              },
              get backdrop() {
                return get$1($0);
              },
              get closeLabel() {
                return get$1(strings).close;
              },
              get display() {
                return get$1(config).codeChallengeDisplay;
              },
              onClose: () => {
                reset$1();
              },
              get placement() {
                return get$1(config).popoverPlacement;
              },
              role: "dialog",
              get "aria-label"() {
                return get$1($1);
              },
              get "aria-labelledby"() {
                return get$1($2);
              },
              get dir() {
                return get$1(dir);
              },
              get updateUISignal() {
                return get$1(updateUISignal);
              },
              children: ($$anchor4, $$slotProps) => {
                var fragment_12 = root_8();
                var node_12 = first_child(fragment_12);
                Code(node_12, {
                  get audioUrl() {
                    return get$1(codeChallengeAudioUrl);
                  },
                  get imageUrl() {
                    return get$1(codeChallengeImageUrl);
                  },
                  onCancel: () => reset$1(),
                  onReload: () => verify(),
                  onSubmit: (code) => verifyServer(code).catch(setError),
                  get codeChallenge() {
                    return get$1(codeChallenge);
                  },
                  get config() {
                    return get$1(config);
                  },
                  get strings() {
                    return get$1(strings);
                  },
                  get titleId() {
                    return codeChallengeTitleId;
                  }
                });
                var node_13 = sibling(node_12, 2);
                {
                  var consequent_13 = ($$anchor5) => {
                    Footer($$anchor5, {
                      get logo() {
                        return get$1(showLogo);
                      },
                      get strings() {
                        return get$1(strings);
                      }
                    });
                  };
                  if_block(node_13, ($$render) => {
                    if (get$1(showFooter) && get$1(config).codeChallengeDisplay !== "standard") $$render(consequent_13);
                  });
                }
                append($$anchor4, fragment_12);
              },
              $$slots: { default: true }
            });
          }
        });
        append($$anchor2, fragment_10);
      };
      if_block(node_9, ($$render) => {
        if (get$1(error) || get$1(currentState) === State.EXPIRED || !isSecureContext) $$render(consequent_12);
        else if (get$1(codeChallenge) && get$1(currentState) === State.CODE) $$render(consequent_14, 1);
      });
    }
    reset(div_1);
    bind_this(div_1, ($$value) => set(elRoot, $$value), () => get$1(elRoot));
    template_effect(
      ($0) => {
        set_attribute(div_1, "data-state", get$1(currentState));
        set_attribute(div_1, "data-display", get$1(config).display || void 0);
        set_attribute(div_1, "data-placement", $0);
        set_attribute(div_1, "data-visible", get$1(visible) || void 0);
        set_attribute(div_1, "dir", get$1(dir));
        set_attribute(label, "for", get$1(checkboxId));
        div_1.dir = div_1.dir;
      },
      [() => getPlacement(get$1(config).display)]
    );
    append($$anchor, fragment);
    var $$pop = pop($$exports);
    $$cleanup();
    return $$pop;
  }
  delegate(["click"]);
  if (typeof window !== "undefined" && window.customElements && !customElements.get("altcha-widget")) customElements.define("altcha-widget", create_custom_element(
    Widget,
    {
      auto: { type: "String" },
      challenge: { type: "String" },
      configuration: { type: "String" },
      display: { type: "String" },
      form: { type: "String" },
      language: { type: "String" },
      name: { type: "String" },
      theme: { type: "String" },
      type: { type: "String" },
      workers: { type: "Number" }
    },
    [],
    [
      "configure",
      "getConfiguration",
      "getState",
      "hide",
      "log",
      "reset",
      "setState",
      "show",
      "updateUI",
      "verify"
    ]
  ));
  const jsContent$1 = '(function() {\n  "use strict";\n  function assertAlgorithm(algorithm, allowed) {\n    if (!allowed.includes(algorithm)) {\n      throw new Error(\n        `Unsupported algorithm: ${String(algorithm)}. Expected one of: ${allowed.join(", ")}.`\n      );\n    }\n  }\n  function bufferStartsWith(buffer, prefix) {\n    if (prefix.length > buffer.length) {\n      return false;\n    }\n    for (let i = 0; i < prefix.length; i++) {\n      if (buffer[i] !== prefix[i]) {\n        return false;\n      }\n    }\n    return true;\n  }\n  function bufferToHex(buffer) {\n    return Array.from(new Uint8Array(buffer)).map((b) => b.toString(16).padStart(2, "0")).join("");\n  }\n  function concatBuffers(a, b) {\n    const out = new Uint8Array(a.length + b.length);\n    out.set(a, 0);\n    out.set(b, a.length);\n    return out;\n  }\n  function hexToBuffer(hex) {\n    if (hex.length % 2 !== 0) {\n      throw new Error(`Hex string must have an even length. Got: ${hex}`);\n    }\n    if (!/^[0-9a-fA-F]*$/.test(hex)) {\n      throw new Error("Hex string contains non-hex characters.");\n    }\n    const buffer = new Uint8Array(hex.length / 2);\n    for (let i = 0; i < buffer.length; i++) {\n      buffer[i] = parseInt(hex.substring(i * 2, i * 2 + 2), 16);\n    }\n    return buffer;\n  }\n  async function delay(ms) {\n    await new Promise((resolve) => setTimeout(resolve, ms));\n  }\n  function timeDuration(start) {\n    return Math.floor((performance.now() - start) * 10) / 10;\n  }\n  var HmacAlgorithm = /* @__PURE__ */ ((HmacAlgorithm2) => {\n    HmacAlgorithm2["SHA_256"] = "SHA-256";\n    HmacAlgorithm2["SHA_384"] = "SHA-384";\n    HmacAlgorithm2["SHA_512"] = "SHA-512";\n    return HmacAlgorithm2;\n  })(HmacAlgorithm || {});\n  Object.values(HmacAlgorithm);\n  const MAX_COUNTER = {\n    string: Number.MAX_SAFE_INTEGER,\n    uint32: 4294967295\n  };\n  function isValidCounter(n, mode) {\n    return Number.isInteger(n) && n >= 0 && n <= MAX_COUNTER[mode];\n  }\n  class PasswordBuffer {\n    constructor(nonce, mode = "uint32") {\n      this.nonce = nonce;\n      this.mode = mode;\n      this.buffer = new Uint8Array(this.nonce.length + this.COUNTER_BYTES);\n      this.buffer.set(this.nonce, 0);\n      this.dataView = new DataView(this.buffer.buffer);\n    }\n    nonce;\n    mode;\n    COUNTER_BYTES = 4;\n    buffer;\n    dataView;\n    encoder = new TextEncoder();\n    /**\n     * Appends the counter to the nonce buffer.\n     * In \'string\' mode, encodes the counter as a UTF-8 string.\n     * In \'uint32\' mode, writes the counter as a big-endian 32-bit integer.\n     * Throws a RangeError unless the counter is an integer the mode encodes exactly.\n     */\n    setCounter(n) {\n      if (!isValidCounter(n, this.mode)) {\n        throw new RangeError(\n          `counter must be an integer from 0 to ${MAX_COUNTER[this.mode]}. Got: ${n}`\n        );\n      }\n      if (this.mode === "string") {\n        return concatBuffers(this.nonce, this.encoder.encode(n.toString()));\n      }\n      this.dataView.setUint32(this.nonce.length, n, false);\n      return this.buffer;\n    }\n  }\n  function assertKeyPrefix(keyPrefix, keyLength) {\n    if (typeof keyPrefix !== "string" || !/^[0-9a-fA-F]+$/.test(keyPrefix)) {\n      throw new Error("keyPrefix must be a non-empty hex string.");\n    }\n    if (keyPrefix.length > keyLength * 2) {\n      throw new Error(\n        `keyPrefix (${keyPrefix.length} hex characters) must not be longer than the key (keyLength: ${keyLength} bytes).`\n      );\n    }\n  }\n  async function solveChallenge(options) {\n    const {\n      challenge,\n      controller,\n      counterMode = "uint32",\n      counterStart = 0,\n      counterStep = 1,\n      deriveKey: deriveKey2,\n      timeout = 9e4\n    } = options;\n    const { nonce, keyLength = 32, keyPrefix, salt } = challenge.parameters;\n    assertKeyPrefix(keyPrefix, keyLength);\n    const nonceBuf = hexToBuffer(nonce);\n    const saltBuf = hexToBuffer(salt);\n    const keyPrefixHex = keyPrefix.toLowerCase();\n    const keyPrefixBuf = keyPrefix.length % 2 === 0 ? hexToBuffer(keyPrefix) : null;\n    const password = new PasswordBuffer(nonceBuf, counterMode);\n    const start = performance.now();\n    let counter = counterStart;\n    let iterations = 0;\n    let derivedKeyHex = "";\n    let lastYield = start;\n    while (true) {\n      if (controller?.signal.aborted || timeout && iterations % 10 === 0 && performance.now() - start > timeout) {\n        return null;\n      }\n      const { derivedKey } = await deriveKey2(\n        challenge.parameters,\n        saltBuf,\n        password.setCounter(counter)\n      );\n      if (iterations % 10 === 0 && performance.now() - lastYield > 200) {\n        await delay(0);\n        lastYield = performance.now();\n      }\n      if (keyPrefixBuf ? bufferStartsWith(derivedKey, keyPrefixBuf) : bufferToHex(derivedKey).startsWith(keyPrefixHex)) {\n        derivedKeyHex = bufferToHex(derivedKey);\n        break;\n      }\n      counter = counter + counterStep;\n      iterations = iterations + 1;\n    }\n    return {\n      counter,\n      derivedKey: derivedKeyHex,\n      time: timeDuration(start)\n    };\n  }\n  function handler(options) {\n    const { deriveKey: deriveKey2 } = options;\n    let controller = void 0;\n    self.onmessage = async (message) => {\n      const { challenge, counterMode, counterStart, counterStep, timeout, type } = message.data;\n      if (type === "abort") {\n        controller?.abort();\n      } else if (type === "work") {\n        controller = new AbortController();\n        let solution;\n        try {\n          solution = await solveChallenge({\n            challenge,\n            controller,\n            counterStart,\n            counterStep,\n            deriveKey: deriveKey2,\n            counterMode,\n            timeout\n          });\n        } catch (err) {\n          return self.postMessage({ error: err });\n        }\n        self.postMessage(solution);\n      }\n    };\n  }\n  async function deriveKey(parameters, salt, password) {\n    const { algorithm, cost, keyLength = 32 } = parameters;\n    assertAlgorithm(algorithm, ["PBKDF2/SHA-256", "PBKDF2/SHA-384", "PBKDF2/SHA-512"]);\n    const passwordKey = await crypto.subtle.importKey(\n      "raw",\n      password,\n      { name: "PBKDF2" },\n      false,\n      ["deriveBits"]\n    );\n    const derivedBits = await crypto.subtle.deriveBits(\n      {\n        name: "PBKDF2",\n        salt,\n        iterations: cost,\n        hash: algorithm.slice("PBKDF2/".length)\n      },\n      passwordKey,\n      keyLength * 8\n    );\n    return {\n      parameters: {},\n      derivedKey: new Uint8Array(derivedBits)\n    };\n  }\n  handler({\n    deriveKey\n  });\n})();\n';
  const createBlob$1 = () => typeof self !== "undefined" && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", jsContent$1], { type: "text/javascript;charset=utf-8" });
  function WorkerWrapper$1(options) {
    const blob = createBlob$1();
    let objURL;
    try {
      objURL = blob && (self.URL || self.webkitURL).createObjectURL(blob);
      if (!objURL) throw "";
      const worker = new Worker(objURL, {
        name: options?.name
      });
      worker.addEventListener("error", () => {
        (self.URL || self.webkitURL).revokeObjectURL(objURL);
      });
      return worker;
    } catch (e) {
      return new Worker(
        "data:text/javascript;charset=utf-8," + encodeURIComponent(jsContent$1),
        {
          name: options?.name
        }
      );
    }
  }
  const jsContent = '(function() {\n  "use strict";\n  function assertAlgorithm(algorithm, allowed) {\n    if (!allowed.includes(algorithm)) {\n      throw new Error(\n        `Unsupported algorithm: ${String(algorithm)}. Expected one of: ${allowed.join(", ")}.`\n      );\n    }\n  }\n  function bufferStartsWith(buffer, prefix) {\n    if (prefix.length > buffer.length) {\n      return false;\n    }\n    for (let i = 0; i < prefix.length; i++) {\n      if (buffer[i] !== prefix[i]) {\n        return false;\n      }\n    }\n    return true;\n  }\n  function bufferToHex(buffer) {\n    return Array.from(new Uint8Array(buffer)).map((b) => b.toString(16).padStart(2, "0")).join("");\n  }\n  function concatBuffers(a, b) {\n    const out = new Uint8Array(a.length + b.length);\n    out.set(a, 0);\n    out.set(b, a.length);\n    return out;\n  }\n  function hexToBuffer(hex) {\n    if (hex.length % 2 !== 0) {\n      throw new Error(`Hex string must have an even length. Got: ${hex}`);\n    }\n    if (!/^[0-9a-fA-F]*$/.test(hex)) {\n      throw new Error("Hex string contains non-hex characters.");\n    }\n    const buffer = new Uint8Array(hex.length / 2);\n    for (let i = 0; i < buffer.length; i++) {\n      buffer[i] = parseInt(hex.substring(i * 2, i * 2 + 2), 16);\n    }\n    return buffer;\n  }\n  async function delay(ms) {\n    await new Promise((resolve) => setTimeout(resolve, ms));\n  }\n  function timeDuration(start) {\n    return Math.floor((performance.now() - start) * 10) / 10;\n  }\n  var HmacAlgorithm = /* @__PURE__ */ ((HmacAlgorithm2) => {\n    HmacAlgorithm2["SHA_256"] = "SHA-256";\n    HmacAlgorithm2["SHA_384"] = "SHA-384";\n    HmacAlgorithm2["SHA_512"] = "SHA-512";\n    return HmacAlgorithm2;\n  })(HmacAlgorithm || {});\n  Object.values(HmacAlgorithm);\n  const MAX_COUNTER = {\n    string: Number.MAX_SAFE_INTEGER,\n    uint32: 4294967295\n  };\n  function isValidCounter(n, mode) {\n    return Number.isInteger(n) && n >= 0 && n <= MAX_COUNTER[mode];\n  }\n  class PasswordBuffer {\n    constructor(nonce, mode = "uint32") {\n      this.nonce = nonce;\n      this.mode = mode;\n      this.buffer = new Uint8Array(this.nonce.length + this.COUNTER_BYTES);\n      this.buffer.set(this.nonce, 0);\n      this.dataView = new DataView(this.buffer.buffer);\n    }\n    nonce;\n    mode;\n    COUNTER_BYTES = 4;\n    buffer;\n    dataView;\n    encoder = new TextEncoder();\n    /**\n     * Appends the counter to the nonce buffer.\n     * In \'string\' mode, encodes the counter as a UTF-8 string.\n     * In \'uint32\' mode, writes the counter as a big-endian 32-bit integer.\n     * Throws a RangeError unless the counter is an integer the mode encodes exactly.\n     */\n    setCounter(n) {\n      if (!isValidCounter(n, this.mode)) {\n        throw new RangeError(\n          `counter must be an integer from 0 to ${MAX_COUNTER[this.mode]}. Got: ${n}`\n        );\n      }\n      if (this.mode === "string") {\n        return concatBuffers(this.nonce, this.encoder.encode(n.toString()));\n      }\n      this.dataView.setUint32(this.nonce.length, n, false);\n      return this.buffer;\n    }\n  }\n  function assertKeyPrefix(keyPrefix, keyLength) {\n    if (typeof keyPrefix !== "string" || !/^[0-9a-fA-F]+$/.test(keyPrefix)) {\n      throw new Error("keyPrefix must be a non-empty hex string.");\n    }\n    if (keyPrefix.length > keyLength * 2) {\n      throw new Error(\n        `keyPrefix (${keyPrefix.length} hex characters) must not be longer than the key (keyLength: ${keyLength} bytes).`\n      );\n    }\n  }\n  async function solveChallenge(options) {\n    const {\n      challenge,\n      controller,\n      counterMode = "uint32",\n      counterStart = 0,\n      counterStep = 1,\n      deriveKey: deriveKey2,\n      timeout = 9e4\n    } = options;\n    const { nonce, keyLength = 32, keyPrefix, salt } = challenge.parameters;\n    assertKeyPrefix(keyPrefix, keyLength);\n    const nonceBuf = hexToBuffer(nonce);\n    const saltBuf = hexToBuffer(salt);\n    const keyPrefixHex = keyPrefix.toLowerCase();\n    const keyPrefixBuf = keyPrefix.length % 2 === 0 ? hexToBuffer(keyPrefix) : null;\n    const password = new PasswordBuffer(nonceBuf, counterMode);\n    const start = performance.now();\n    let counter = counterStart;\n    let iterations = 0;\n    let derivedKeyHex = "";\n    let lastYield = start;\n    while (true) {\n      if (controller?.signal.aborted || timeout && iterations % 10 === 0 && performance.now() - start > timeout) {\n        return null;\n      }\n      const { derivedKey } = await deriveKey2(\n        challenge.parameters,\n        saltBuf,\n        password.setCounter(counter)\n      );\n      if (iterations % 10 === 0 && performance.now() - lastYield > 200) {\n        await delay(0);\n        lastYield = performance.now();\n      }\n      if (keyPrefixBuf ? bufferStartsWith(derivedKey, keyPrefixBuf) : bufferToHex(derivedKey).startsWith(keyPrefixHex)) {\n        derivedKeyHex = bufferToHex(derivedKey);\n        break;\n      }\n      counter = counter + counterStep;\n      iterations = iterations + 1;\n    }\n    return {\n      counter,\n      derivedKey: derivedKeyHex,\n      time: timeDuration(start)\n    };\n  }\n  function handler(options) {\n    const { deriveKey: deriveKey2 } = options;\n    let controller = void 0;\n    self.onmessage = async (message) => {\n      const { challenge, counterMode, counterStart, counterStep, timeout, type } = message.data;\n      if (type === "abort") {\n        controller?.abort();\n      } else if (type === "work") {\n        controller = new AbortController();\n        let solution;\n        try {\n          solution = await solveChallenge({\n            challenge,\n            controller,\n            counterStart,\n            counterStep,\n            deriveKey: deriveKey2,\n            counterMode,\n            timeout\n          });\n        } catch (err) {\n          return self.postMessage({ error: err });\n        }\n        self.postMessage(solution);\n      }\n    };\n  }\n  async function deriveKey(parameters, salt, password) {\n    const { algorithm, keyLength = 32 } = parameters;\n    assertAlgorithm(algorithm, ["SHA-256", "SHA-384", "SHA-512"]);\n    const iterations = Math.max(1, parameters.cost);\n    let derivedKey = concatBuffers(salt, password);\n    for (let i = 0; i < iterations; i++) {\n      derivedKey = new Uint8Array(await crypto.subtle.digest(algorithm, derivedKey));\n    }\n    return {\n      parameters: {},\n      derivedKey: derivedKey.slice(0, keyLength)\n    };\n  }\n  handler({\n    deriveKey\n  });\n})();\n';
  const createBlob = () => typeof self !== "undefined" && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", jsContent], { type: "text/javascript;charset=utf-8" });
  function WorkerWrapper(options) {
    const blob = createBlob();
    let objURL;
    try {
      objURL = blob && (self.URL || self.webkitURL).createObjectURL(blob);
      if (!objURL) throw "";
      const worker = new Worker(objURL, {
        name: options?.name
      });
      worker.addEventListener("error", () => {
        (self.URL || self.webkitURL).revokeObjectURL(objURL);
      });
      return worker;
    } catch (e) {
      return new Worker(
        "data:text/javascript;charset=utf-8," + encodeURIComponent(jsContent),
        {
          name: options?.name
        }
      );
    }
  }
  const css = ':root {\n  --altcha-border-color: var(--altcha-color-neutral);\n  --altcha-border-width: 1px;\n  --altcha-border-radius: 6px;\n  --altcha-color-base: light-dark(oklch(100% 0.00011 271.152), oklch(20.904% 0.00002 271.152));\n  --altcha-color-base-content: light-dark(\n  	oklch(20.904% 0.00002 271.152),\n  	oklch(100% 0.00011 271.152)\n  );\n  --altcha-color-error: oklch(51.284% 0.20527 28.678);\n  --altcha-color-error-content: oklch(100% 0.00011 271.152);\n  --altcha-color-neutral: light-dark(oklch(83.591% 0.0001 271.152), oklch(46.04% 0.00005 271.152));\n  --altcha-color-neutral-content: light-dark(\n  	oklch(46.76% 0.00005 271.152),\n  	oklch(100% 0.00011 271.152)\n  );\n  --altcha-color-primary: oklch(40.279% 0.2449 268.131);\n  --altcha-color-primary-content: oklch(100% 0.00011 271.152);\n  --altcha-color-success: oklch(55.748% 0.18968 142.511);\n  --altcha-color-success-content: oklch(100% 0.00011 271.152);\n  --altcha-checkbox-border-color: light-dark(\n  	oklch(66.494% 0.00233 15.434),\n  	oklch(51.028% 0.00006 271.152)\n  );\n  --altcha-checkbox-border-radius: 5px;\n  --altcha-checkbox-border-width: var(--altcha-border-width);\n  --altcha-checkbox-native-accent-color: auto;\n  --altcha-checkbox-outline: 2px solid var(--altcha-checkbox-outline-color);\n  --altcha-checkbox-outline-color: -webkit-focus-ring-color;\n  --altcha-checkbox-outline-offset: 2px;\n  --altcha-checkbox-size: 22px;\n  --altcha-checkbox-transition-duration: var(--altcha-transition-duration);\n  --altcha-input-background-color: var(--altcha-color-base);\n  --altcha-input-border-radius: 3px;\n  --altcha-input-border-width: 1px;\n  --altcha-input-color: var(--altcha-color-base-content);\n  --altcha-input-placeholder-color: light-dark(\n  	oklch(46.76% 0.00005 271.152),\n  	oklch(70% 0.00005 271.152)\n  );\n  --altcha-max-width: 320px;\n  --altcha-padding: 0.75rem;\n  --altcha-popover-arrow-size: 6px;\n  --altcha-popover-color: var(--altcha-border-color);\n  --altcha-shadow: drop-shadow(3px 3px 6px oklch(0% 0 0 / 0.2));\n  --altcha-spinner-color: var(--altcha-color-base-content);\n  --altcha-switch-background-color: var(--altcha-color-neutral);\n  --altcha-switch-border-radius: 9999px;\n  --altcha-switch-height: var(--altcha-checkbox-size);\n  --altcha-switch-padding: 0.25rem;\n  --altcha-switch-width: calc(var(--altcha-checkbox-size) * 1.75);\n  --altcha-switch-toggle-border-radius: 100%;\n  --altcha-switch-toggle-color: var(--altcha-color-neutral-content);\n  --altcha-switch-toggle-size: calc(\n  	var(--altcha-switch-height) - calc(var(--altcha-switch-padding) * 2)\n  );\n  --altcha-transition-duration: 0.6s;\n  --altcha-z-index: 99999999;\n  --altcha-z-index-popover: 999999999;\n}\n\n@supports (-moz-appearance: none) {\n  :root {\n    --altcha-checkbox-outline-color: var(--altcha-color-primary);\n  }\n}\n.altcha {\n  all: revert-layer;\n  writing-mode: horizontal-tb;\n  display: none;\n  font-family: inherit;\n  font-size: inherit;\n  position: relative;\n}\n.altcha[data-visible] {\n  display: block;\n}\n.altcha-popover, .altcha-popover * {\n  all: revert-layer;\n  writing-mode: horizontal-tb;\n  box-sizing: border-box;\n  font-family: inherit;\n  font-size: inherit;\n  line-height: 1.25;\n}\n.altcha * {\n  all: revert-layer;\n  box-sizing: border-box;\n  font-family: inherit;\n  font-size: inherit;\n  line-height: 1.25;\n}\n.altcha a, .altcha-popover a {\n  color: currentColor;\n  text-decoration: none;\n}\n.altcha a:hover, .altcha-popover a:hover {\n  color: currentColor;\n}\n.altcha-main {\n  align-items: start;\n  background-color: var(--altcha-color-base);\n  border: var(--altcha-border-width, 1px) solid var(--altcha-border-color);\n  border-radius: var(--altcha-border-radius, 0);\n  color: var(--altcha-color-base-content);\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  justify-content: space-between;\n  padding: var(--altcha-padding);\n  max-inline-size: var(--altcha-max-width, 100%);\n}\n.altcha-main > * {\n  display: flex;\n  inline-size: 100%;\n}\n.altcha-main > *:first-child {\n  flex-grow: 1;\n  gap: 0.5rem;\n}\n.altcha-checkbox-wrap {\n  align-items: center;\n  display: flex;\n  flex-direction: row;\n  flex-grow: 1;\n  gap: 0.5rem;\n}\n.altcha-checkbox-wrap > * {\n  display: flex;\n}\n.altcha-logo {\n  opacity: 0.7;\n}\n.altcha-footer {\n  align-items: center;\n  display: flex;\n  flex-grow: 1;\n  gap: 0.5rem;\n  justify-content: flex-end;\n  font-size: 0.7rem;\n  opacity: 0.7;\n}\n.altcha-footer p {\n  margin: 0;\n  padding: 0;\n}\n.altcha-error {\n  font-size: 0.85rem;\n}\n.altcha-button {\n  align-items: center;\n  background: var(--altcha-color-primary);\n  border: var(--altcha-input-border-width) solid var(--altcha-color-primary);\n  border-radius: var(--altcha-input-border-radius);\n  color: var(--altcha-color-primary-content);\n  cursor: pointer;\n  display: flex;\n  font-size: 0.9rem;\n  gap: 0.5rem;\n  padding: 0.35rem;\n}\n.altcha-button:focus {\n  border-color: var(--altcha-color-primary);\n  outline: var(--altcha-checkbox-outline);\n  outline-offset: var(--altcha-checkbox-outline-offset);\n}\n.altcha-button > .altcha-spinner, .altcha-button > svg {\n  block-size: 20px;\n  inline-size: 20px;\n}\n.altcha-button-secondary {\n  background: transparent;\n  border-color: var(--altcha-color-neutral);\n  color: var(--altcha-color-neutral-content);\n}\n.altcha-input {\n  background: var(--altcha-input-background-color);\n  border: var(--altcha-input-border-width) solid var(--altcha-input-border-color, var(--altcha-checkbox-border-color));\n  border-radius: var(--altcha-input-border-radius);\n  color: var(--altcha-input-color);\n  flex-grow: 1;\n  font-size: 1rem;\n  min-inline-size: 0;\n  padding: 0.25rem;\n  inline-size: auto;\n}\n.altcha-input::placeholder {\n  color: var(--altcha-input-placeholder-color);\n  opacity: 1;\n}\n.altcha-input:focus {\n  border-color: var(--altcha-color-primary);\n  outline: var(--altcha-checkbox-outline);\n  outline-offset: var(--altcha-checkbox-outline-offset);\n}\n.altcha-spinner {\n  animation: altcha-rotate 0.6s linear infinite;\n  border-radius: 100%;\n  border: var(--altcha-checkbox-border-width) solid var(--altcha-spinner-color);\n  border-block-end-color: transparent;\n  border-inline-end-color: transparent;\n  opacity: 0.7;\n}\n.altcha-popover {\n  background-color: var(--altcha-color-base);\n  border: var(--altcha-border-width) solid var(--altcha-border-color);\n  border-radius: var(--altcha-border-radius);\n  color: var(--altcha-color-base-content);\n  filter: var(--altcha-shadow);\n  position: absolute;\n  inset-inline-start: calc(var(--altcha-padding) / 2);\n  max-inline-size: calc(var(--altcha-max-width) - var(--altcha-padding));\n  inset-block-start: calc(var(--altcha-padding) + var(--altcha-checkbox-size) + var(--altcha-popover-arrow-size));\n  z-index: var(--altcha-z-index-popover);\n}\n.altcha-popover-arrow {\n  border: var(--altcha-popover-arrow-size) solid transparent;\n  border-block-end-color: var(--altcha-popover-color);\n  content: "";\n  block-size: 0;\n  inset-inline-start: calc(var(--altcha-checkbox-size) / 2);\n  position: absolute;\n  inset-block-start: calc(var(--altcha-popover-arrow-size) * -2);\n  inline-size: 0;\n}\n.altcha-popover-content {\n  max-block-size: 100dvh;\n  overflow: auto;\n  padding: var(--altcha-padding);\n}\n.altcha-popover[data-top=true][data-display=standard] {\n  inset-block-end: calc(100% - (var(--altcha-padding) - var(--altcha-popover-arrow-size)));\n  inset-block-start: auto;\n}\n.altcha-popover[data-top=true][data-display=standard] .altcha-popover-arrow {\n  border-block-end-color: transparent;\n  border-block-start-color: var(--altcha-popover-color);\n  inset-block-end: calc(var(--altcha-popover-arrow-size) * -2);\n  inset-block-start: auto;\n}\n.altcha-popover[data-variant=error] {\n  --altcha-popover-color: var(--altcha-color-error);\n  background-color: var(--altcha-color-error);\n  border-color: var(--altcha-color-error);\n  color: var(--altcha-color-error-content);\n}\n.altcha-popover[data-variant=error] .altcha-popover-content {\n  padding: calc(var(--altcha-padding) / 1.5) var(--altcha-padding);\n}\n.altcha-popover[data-display=overlay] {\n  animation: altcha-overlay-slidein 0.5s forwards;\n  left: 50%;\n  position: fixed;\n  inset-block-start: 45%;\n  transform: translate(-50%, -50%);\n  inline-size: var(--altcha-max-width);\n  z-index: var(--altcha-z-index);\n}\n.altcha-popover[data-display=bottomsheet] {\n  animation: altcha-bottomsheet-slideup 0.5s forwards;\n  border-end-start-radius: 0;\n  border-end-end-radius: 0;\n  border-block-end: 0;\n  inset-block-end: -100%;\n  left: 50%;\n  position: fixed;\n  inset-block-start: auto;\n  transform: translate(-50%, 0);\n  inline-size: var(--altcha-max-width);\n  z-index: var(--altcha-z-index);\n}\n.altcha-popover[data-display=bottomsheet] .altcha-popover-content {\n  padding-block-end: calc(var(--altcha-padding) * 2);\n}\n.altcha-popover-backdrop {\n  background: var(--altcha-color-base-content);\n  inset: 0;\n  opacity: 0.1;\n  position: fixed;\n  transition: opacity 0.5s;\n  z-index: var(--altcha-z-index);\n}\n.altcha-popover-close {\n  background: none;\n  border: 0;\n  color: var(--altcha-color-base-content);\n  cursor: pointer;\n  display: inline-block;\n  font-size: 1rem;\n  block-size: 1.25rem;\n  line-height: 0.95;\n  padding: 0;\n  position: absolute;\n  inset-inline-end: 0;\n  text-align: center;\n  text-shadow: 0 0 1px var(--altcha-color-base);\n  inset-block-start: -1.5rem;\n  inline-size: 1.25rem;\n  z-index: var(--altcha-z-index);\n}\n.altcha-popover-close:focus-visible {\n  outline: var(--altcha-checkbox-outline);\n  outline-offset: 0;\n}\n.altcha-popover[data-display=bottomsheet] .altcha-footer, .altcha-popover[data-display=overlay] .altcha-footer {\n  align-items: center;\n  justify-content: center;\n  padding-block-start: 1rem;\n  gap: 0.5rem;\n}\n.altcha-popover[data-display=bottomsheet] .altcha-footer svg, .altcha-popover[data-display=overlay] .altcha-footer svg {\n  block-size: 18px;\n  inline-size: 18px;\n  vertical-align: middle;\n}\n.altcha-code-challenge > form {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.altcha-code-challenge-title {\n  font-weight: 600;\n}\n.altcha-code-challenge-image {\n  background: white;\n  border: var(--altcha-input-border-width) solid var(--altcha-color-neutral);\n  border-radius: var(--altcha-input-border-radius);\n  object-fit: contain;\n  block-size: 50px;\n}\n.altcha-code-challenge-row {\n  display: flex;\n  gap: 0.5rem;\n}\n.altcha-code-challenge-buttons {\n  align-items: center;\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  margin-block-start: var(--altcha-padding);\n  justify-content: space-between;\n}\n.altcha-code-challenge-buttons button {\n  justify-content: center;\n  inline-size: 100%;\n}\n.altcha-popover .altcha-code-challenge-text {\n  color: inherit;\n  font-size: 0.85rem;\n  line-height: 1.25;\n  margin: 0;\n  padding: 0;\n}\n.altcha-popover .altcha-sr-only {\n  block-size: 1px;\n  clip-path: inset(50%);\n  inline-size: 1px;\n  margin: -1px;\n  overflow: hidden;\n  padding: 0;\n  position: absolute;\n  white-space: nowrap;\n}\n.altcha-checkbox {\n  cursor: pointer;\n  flex-shrink: 0;\n  block-size: var(--altcha-checkbox-size);\n  position: relative;\n  inline-size: var(--altcha-checkbox-size);\n}\n.altcha-checkbox input {\n  appearance: none;\n  background: var(--altcha-input-background-color);\n  border: var(--altcha-checkbox-border-width, 2px) solid var(--altcha-checkbox-border-color);\n  border-radius: var(--altcha-checkbox-border-radius);\n  cursor: pointer;\n  block-size: var(--altcha-checkbox-size);\n  inset-inline-start: 0;\n  margin: 0;\n  padding: 0;\n  position: absolute;\n  inset-block-start: 0;\n  inline-size: var(--altcha-checkbox-size);\n}\n@supports (hanging-punctuation: first) and (font: -apple-system-body) and (-webkit-appearance: none) {\n  .altcha-checkbox input {\n    /* Safari-only: fixes focus outline (focus-visible: no ring after mouse click) */\n  }\n  .altcha-checkbox input:focus-visible {\n    outline-width: 2px;\n    outline-style: solid;\n  }\n}\n.altcha-checkbox input:before {\n  border-radius: var(--altcha-checkbox-border-radius);\n  content: "";\n  inline-size: 100%;\n  block-size: 100%;\n  background: var(--altcha-color-neutral);\n  display: block;\n  transform: scale(0);\n}\n.altcha-checkbox input:checked {\n  background-color: var(--altcha-color-success);\n  border-color: var(--altcha-color-success);\n}\n.altcha-checkbox input:checked::before {\n  background-color: var(--altcha-color-success);\n  opacity: 0;\n  transform: scale(2.2);\n  transition: all var(--altcha-checkbox-transition-duration) ease;\n  transition-delay: 0.1s;\n}\n.altcha-checkbox svg {\n  --altcha-radio-svg-size: calc(var(--altcha-checkbox-size) * 0.5);\n  --altcha-radio-svg-offset: calc(var(--altcha-checkbox-size) * 0.25);\n  fill: none;\n  inset-inline-start: var(--altcha-radio-svg-offset);\n  block-size: var(--altcha-radio-svg-size);\n  opacity: 0;\n  pointer-events: none;\n  position: absolute;\n  stroke: currentColor;\n  stroke-width: 2;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n  stroke-dasharray: 16px;\n  stroke-dashoffset: 16px;\n  inset-block-start: var(--altcha-radio-svg-offset);\n  transform: translate3d(0, 0, 0);\n  inline-size: var(--altcha-radio-svg-size);\n}\n.altcha-checkbox input:checked + svg {\n  color: var(--altcha-color-success-content);\n  opacity: 1;\n  stroke-dashoffset: 0;\n  transition: all var(--altcha-checkbox-transition-duration) ease;\n  transition-delay: 0.1s;\n}\n.altcha-checkbox-spinner {\n  display: none;\n  inset-inline-start: 0;\n  block-size: var(--altcha-checkbox-size);\n  position: absolute;\n  inset-block-start: 0;\n  inline-size: var(--altcha-checkbox-size);\n}\n.altcha-checkbox[data-loading=true] input {\n  appearance: none;\n  opacity: 0;\n  pointer-events: none;\n}\n.altcha-checkbox[data-loading=true] .altcha-checkbox-spinner {\n  display: block;\n}\n.altcha-checkbox-native {\n  flex-shrink: 0;\n  block-size: var(--altcha-checkbox-size);\n  position: relative;\n  inline-size: var(--altcha-checkbox-size);\n}\n.altcha-checkbox-native input {\n  accent-color: var(--altcha-checkbox-native-accent-color);\n  block-size: var(--altcha-checkbox-size);\n  margin: 0;\n  inline-size: var(--altcha-checkbox-size);\n}\n.altcha-checkbox-native-spinner {\n  display: none;\n  inset-inline-start: 0;\n  block-size: var(--altcha-checkbox-size);\n  position: absolute;\n  inset-block-start: 0;\n  inline-size: var(--altcha-checkbox-size);\n}\n.altcha-checkbox-native[data-loading=true] input {\n  appearance: none;\n  opacity: 0;\n  pointer-events: none;\n}\n.altcha-checkbox-native[data-loading=true] .altcha-checkbox-native-spinner {\n  display: block;\n}\n.altcha-switch {\n  align-items: center;\n  border-radius: var(--altcha-switch-border-radius);\n  background-color: var(--altcha-switch-background-color);\n  display: flex;\n  block-size: var(--altcha-switch-height);\n  padding: var(--altcha-switch-padding);\n  position: relative;\n  inline-size: var(--altcha-switch-width);\n}\n.altcha-switch:focus-within {\n  outline: var(--altcha-checkbox-outline);\n  outline-offset: var(--altcha-checkbox-outline-offset);\n}\n.altcha-switch input {\n  appearance: none;\n  cursor: pointer;\n  block-size: 100%;\n  inset-inline-start: 0;\n  opacity: 0;\n  position: absolute;\n  inset-block-start: 0;\n  inline-size: 100%;\n}\n.altcha-switch-toggle {\n  align-items: center;\n  background-color: var(--altcha-switch-toggle-color);\n  border-radius: var(--altcha-switch-toggle-border-radius);\n  cursor: pointer;\n  display: flex;\n  block-size: var(--altcha-switch-toggle-size);\n  justify-content: center;\n  inset-inline-start: var(--altcha-switch-padding);\n  pointer-events: none;\n  position: absolute;\n  transition: inline-size 150ms ease-out, inset-inline-start 150ms ease-out;\n  inline-size: var(--altcha-switch-toggle-size);\n}\n.altcha-switch-spinner {\n  display: none;\n  block-size: var(--altcha-switch-toggle-size);\n  inline-size: var(--altcha-switch-toggle-size);\n}\n.altcha-switch[data-loading=true] {\n  pointer-events: none;\n}\n.altcha-switch[data-loading=true] .altcha-switch-spinner {\n  display: block;\n}\n.altcha-switch[data-loading=true] .altcha-switch-toggle {\n  background-color: transparent;\n  inset-inline-start: calc(50% - var(--altcha-switch-toggle-size) / 2);\n}\n[data-state=verified] .altcha-switch {\n  --altcha-switch-background-color: var(--altcha-color-success);\n}\n[data-state=verified] .altcha-switch-toggle {\n  background-color: var(--altcha-color-success-content);\n  inset-inline-start: calc(100% - var(--altcha-switch-height) + var(--altcha-switch-padding));\n}\n.altcha-floating-arrow {\n  border: 6px solid transparent;\n  border-block-end-color: var(--altcha-border-color);\n  content: "";\n  block-size: 0;\n  left: 12px;\n  position: absolute;\n  inset-block-start: -12px;\n  inline-size: 0;\n}\n.altcha-overlay-backdrop {\n  inset: 0;\n  position: fixed;\n  transition: opacity var(--altcha-transition-duration);\n  z-index: var(--altcha-z-index);\n}\n.altcha-overlay-close {\n  background: none;\n  border: 0;\n  display: inline-block;\n  color: currentColor;\n  cursor: pointer;\n  font-size: 1rem;\n  block-size: 1rem;\n  line-height: 0.85;\n  padding: 0;\n  position: absolute;\n  inset-inline-end: 0;\n  text-align: center;\n  text-shadow: 0 0 1px var(--altcha-color-base);\n  inset-block-start: -1.5rem;\n  inline-size: 1rem;\n  z-index: var(--altcha-z-index);\n}\n.altcha-overlay-close:focus-visible {\n  outline: var(--altcha-checkbox-outline);\n  outline-offset: 0;\n}\n.altcha[data-display=overlay] {\n  animation: altcha-overlay-slidein var(--altcha-transition-duration) forwards;\n  filter: var(--altcha-shadow);\n  left: 50%;\n  opacity: 0;\n  position: fixed;\n  inset-block-start: 45%;\n  transform: translate(-50%, -50%);\n  z-index: var(--altcha-z-index);\n}\n.altcha[data-display=overlay] .altcha-main {\n  inline-size: var(--altcha-max-width);\n}\n.altcha[data-display=floating] {\n  display: none;\n  filter: var(--altcha-shadow);\n  left: var(--altcha-floating-left, -100%);\n  position: fixed;\n  top: var(--altcha-floating-top, -100%);\n  z-index: var(--altcha-z-index);\n}\n.altcha[data-display=floating] .altcha-main {\n  inline-size: var(--altcha-max-width);\n}\n.altcha[data-display=floating][data-floating-position=top] .altcha-floating-arrow {\n  border-block-end-color: transparent;\n  border-block-start-color: var(--altcha-border-color);\n  inset-block-end: -12px;\n  inset-block-start: auto;\n}\n.altcha[data-display=floating][data-visible] {\n  display: flex;\n}\n.altcha[data-display=bar] {\n  inset-block-end: 0;\n  filter: var(--altcha-shadow);\n  inset-inline: 0;\n  position: fixed;\n  transform: translateY(100%);\n  transition: transform var(--altcha-transition-duration), visibility var(--altcha-transition-duration);\n  visibility: hidden;\n  z-index: var(--altcha-z-index);\n}\n.altcha[data-display=bar] .altcha-main {\n  align-items: center;\n  border-radius: 0;\n  border-block-width: var(--altcha-border-width) 0;\n  border-inline-width: 0;\n  flex-direction: row;\n  max-inline-size: 100% !important;\n}\n.altcha[data-display=bar] .altcha-main > * {\n  inline-size: auto;\n}\n.altcha[data-display=bar][data-placement=top] {\n  inset-block-end: auto;\n  inset-block-start: 0;\n  transform: translateY(-100%);\n}\n.altcha[data-display=bar][data-placement=top] .altcha-main {\n  border-block-width: 0 var(--altcha-border-width);\n}\n.altcha[data-display=bar]:not([data-state=unverified]) {\n  transform: none;\n  visibility: visible;\n}\n.altcha[data-display=invisible] {\n  display: none;\n}\n\n@keyframes altcha-rotate {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n@keyframes altcha-bottomsheet-slideup {\n  100% {\n    inset-block-end: 0;\n  }\n}\n@keyframes altcha-overlay-slidein {\n  100% {\n    opacity: 1;\n    inset-block-start: 50%;\n  }\n}';
  injectCss(css);
  $altcha.algorithms.set("SHA-256", () => new WorkerWrapper());
  $altcha.algorithms.set("SHA-384", () => new WorkerWrapper());
  $altcha.algorithms.set("SHA-512", () => new WorkerWrapper());
  $altcha.algorithms.set("PBKDF2/SHA-256", () => new WorkerWrapper$1());
  $altcha.algorithms.set("PBKDF2/SHA-384", () => new WorkerWrapper$1());
  $altcha.algorithms.set("PBKDF2/SHA-512", () => new WorkerWrapper$1());
  const i18n$12 = {
    ariaLinkLabel: "Altcha (الموقع الرسمي، يفتح في علامة تبويب جديدة)",
    enterCode: "أدخل الرمز",
    enterCodeAria: "أدخل الرمز الظاهر في الصورة. اضغط على المسافة لسماع الرمز.",
    error: "فشل التحقق. حاول مرة أخرى لاحقاً.",
    expired: "انتهت صلاحية التحقق. حاول مرة أخرى.",
    footer: 'محمي بواسطة <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (الموقع الرسمي، يفتح في علامة تبويب جديدة)">ALTCHA</a>',
    getAudioChallenge: "تشغيل الرمز صوتياً",
    label: "أنا لست روبوتاً",
    loading: "جارٍ التحميل...",
    reload: "الحصول على رمز جديد",
    verify: "تحقق",
    verificationRequired: "مطلوب التحقق!",
    verified: "تم التحقق",
    verifying: "جارٍ التحقق...",
    waitAlert: "جارٍ التحقق... يرجى الانتظار.",
    cancel: "إلغاء",
    close: "إغلاق نافذة التحقق",
    audioError: "تعذّر تشغيل الصوت. احصل على رمز جديد للمحاولة مرة أخرى.",
    codeImageAlt: "صورة CAPTCHA للرمز المطلوب إدخاله",
    enterCodeFromImage: "للتأكيد على أنك لست روبوتاً، أدخل الرمز الظاهر في الصورة أدناه."
  };
  globalThis.$altcha.i18n.set("ar", i18n$12);
  const i18n$11 = {
    ariaLinkLabel: "Altcha (официален уебсайт, отваря се в нов раздел)",
    enterCode: "Въведете код",
    enterCodeAria: "Въведете кода от изображението. Натиснете Space, за да чуете кода.",
    error: "Проверката неуспешна. Моля, опитайте по-късно.",
    expired: "Времето за проверка изтече. Моля, опитайте отново.",
    footer: 'Защитено от <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (официален уебсайт, отваря се в нов раздел)">ALTCHA</a>',
    getAudioChallenge: "Възпроизвеждане на кода като аудио",
    label: "Аз не съм робот",
    loading: "Зареждане...",
    reload: "Нов код",
    verify: "Провери",
    verificationRequired: "Изисква се проверка!",
    verified: "Проверено",
    verifying: "Проверява се...",
    waitAlert: "Проверката е в процес... моля изчакайте.",
    cancel: "Отказ",
    close: "Затваряне на прозореца за проверка",
    audioError: "Аудиото не можа да бъде възпроизведено. Поискайте нов код, за да опитате отново.",
    codeImageAlt: "CAPTCHA изображение на кода за въвеждане",
    enterCodeFromImage: "За да потвърдите, че не сте робот, въведете кода от изображението по-долу."
  };
  globalThis.$altcha.i18n.set("bg", i18n$11);
  const i18n$10 = {
    ariaLinkLabel: "Altcha (афіцыйны сайт, адкрываецца ў новай укладцы)",
    enterCode: "Увядзіце код",
    enterCodeAria: "Увядзіце код з малюнка. Націсніце прабел, каб пачуць код.",
    error: "Праверка не прайшла. Паспрабуйце пазней.",
    expired: "Тэрмін праверкі скончыўся. Паспрабуйце зноў.",
    footer: 'Абаронена <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (афіцыйны сайт, адкрываецца ў новай укладцы)">ALTCHA</a>',
    getAudioChallenge: "Прайграць код у аўдыё",
    label: "Я не робат",
    loading: "Загрузка...",
    reload: "Атрымаць новы код",
    verify: "Праверыць",
    verificationRequired: "Патрабуецца праверка!",
    verified: "Праверана",
    verifying: "Правяраем...",
    waitAlert: "Праверка... калі ласка, пачакайце.",
    cancel: "Скасаваць",
    close: "Закрыць акно праверкі",
    audioError: "Не ўдалося прайграць аўдыё. Атрымайце новы код, каб паспрабаваць зноў.",
    codeImageAlt: "CAPTCHA-малюнак з кодам для ўводу",
    enterCodeFromImage: "Каб пацвердзіць, што вы не робат, увядзіце код з малюнка ніжэй."
  };
  globalThis.$altcha.i18n.set("be", i18n$10);
  const i18n$$ = {
    ariaLinkLabel: "Altcha (službena web stranica, otvara se u novoj kartici)",
    enterCode: "Unesite kod",
    enterCodeAria: "Unesite kod sa slike. Pritisnite Space da biste čuli kod.",
    error: "Verifikacija nije uspjela. Pokušajte ponovo kasnije.",
    expired: "Verifikacija je istekla. Pokušajte ponovo.",
    footer: 'Zaštićeno od strane <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (službena web stranica, otvara se u novoj kartici)">ALTCHA</a>',
    getAudioChallenge: "Pusti zvučni zapis koda",
    label: "Nisam robot",
    loading: "Učitavanje...",
    reload: "Dohvati novi kod",
    verify: "Verifikuj",
    verificationRequired: "Verifikacija je obavezna!",
    verified: "Verifikovano",
    verifying: "Verifikacija u toku...",
    waitAlert: "Verifikacija u toku... molimo vas da sačekate.",
    cancel: "Odustani",
    close: "Zatvori prozor za verifikaciju",
    audioError: "Zvučni zapis nije moguće reproducirati. Dohvatite novi kod da pokušate ponovo.",
    codeImageAlt: "CAPTCHA slika koda za unos",
    enterCodeFromImage: "Da potvrdite da niste robot, unesite kod sa slike ispod."
  };
  globalThis.$altcha.i18n.set("bs", i18n$$);
  const i18n$_ = {
    ariaLinkLabel: "Altcha (lloc web oficial, s’obre en una pestanya nova)",
    enterCode: "Introdueix el codi",
    enterCodeAria: "Introdueix el codi de la imatge. Prem Espai per escoltar el codi.",
    error: "Verificació fallida. Torna-ho a provar més tard.",
    expired: "Verificació expirada. Torna-ho a provar.",
    footer: 'Protegit per <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (lloc web oficial, s’obre en una pestanya nova)">ALTCHA</a>',
    getAudioChallenge: "Reprodueix l’àudio del codi",
    label: "No sóc un robot",
    loading: "Carregant...",
    reload: "Obté un codi nou",
    verify: "Verificar",
    verificationRequired: "Es requereix verificació!",
    verified: "Verificat",
    verifying: "Verificant...",
    waitAlert: "Verificant... si us plau, espera.",
    cancel: "Cancel·la",
    close: "Tanca la finestra de verificació",
    audioError: "No s’ha pogut reproduir l’àudio. Obté un codi nou per tornar-ho a provar.",
    codeImageAlt: "Imatge CAPTCHA del codi que cal introduir",
    enterCodeFromImage: "Per confirmar que no ets un robot, introdueix el codi de la imatge següent."
  };
  globalThis.$altcha.i18n.set("ca", i18n$_);
  const i18n$Z = {
    ariaLinkLabel: "Altcha (oficiální web, otevře se na nové kartě)",
    enterCode: "Zadejte kód",
    enterCodeAria: "Zadejte kód z obrázku. Stisknutím mezerníku si kód poslechnete.",
    error: "Ověření selhalo. Zkuste to prosím později.",
    expired: "Ověření vypršelo. Zkuste to prosím znovu.",
    footer: 'Chráněno pomocí <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (oficiální web, otevře se na nové kartě)">ALTCHA</a>',
    getAudioChallenge: "Přehrát zvukovou verzi kódu",
    label: "Nejsem robot",
    loading: "Načítání...",
    reload: "Získat nový kód",
    verify: "Ověřit",
    verificationRequired: "Vyžaduje se ověření!",
    verified: "Ověřeno",
    verifying: "Ověřování...",
    waitAlert: "Probíhá ověření... prosím počkejte.",
    cancel: "Zrušit",
    close: "Zavřít okno ověření",
    audioError: "Zvuk se nepodařilo přehrát. Získejte nový kód a zkuste to znovu.",
    codeImageAlt: "Obrázek CAPTCHA s kódem k zadání",
    enterCodeFromImage: "Abyste potvrdili, že nejste robot, zadejte kód z obrázku níže."
  };
  globalThis.$altcha.i18n.set("cs", i18n$Z);
  const i18n$Y = {
    ariaLinkLabel: "Altcha (officiel hjemmeside, åbner i en ny fane)",
    enterCode: "Indtast kode",
    enterCodeAria: "Indtast koden fra billedet. Tryk på mellemrumstasten for at høre koden.",
    error: "Verificering mislykkedes. Prøv venligst igen senere.",
    expired: "Verificering udløbet. Prøv venligst igen.",
    footer: 'Beskyttet af <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (officiel hjemmeside, åbner i en ny fane)">ALTCHA</a>',
    getAudioChallenge: "Afspil koden som lyd",
    label: "Jeg er ikke en robot",
    loading: "Indlæser...",
    reload: "Få en ny kode",
    verify: "Verificer",
    verificationRequired: "Verificering kræves!",
    verified: "Verificeret",
    verifying: "Verificerer...",
    waitAlert: "Verificerer... vent venligst.",
    cancel: "Annuller",
    close: "Luk bekræftelsesvinduet",
    audioError: "Lyden kunne ikke afspilles. Få en ny kode for at prøve igen.",
    codeImageAlt: "CAPTCHA-billede af koden, der skal indtastes",
    enterCodeFromImage: "For at bekræfte, at du ikke er en robot, skal du indtaste koden fra billedet herunder."
  };
  globalThis.$altcha.i18n.set("da", i18n$Y);
  const i18n$X = {
    ariaLinkLabel: "Altcha (offizielle Website, öffnet in neuem Tab)",
    enterCode: "Code eingeben",
    enterCodeAria: "Geben Sie den Code aus dem Bild ein. Drücken Sie die Leertaste, um den Code anzuhören.",
    error: "Überprüfung fehlgeschlagen. Bitte versuchen Sie es später erneut.",
    expired: "Überprüfung abgelaufen. Bitte versuchen Sie es erneut.",
    footer: 'Geschützt durch <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (offizielle Website, öffnet in neuem Tab)">ALTCHA</a>',
    getAudioChallenge: "Code als Audio abspielen",
    label: "Ich bin kein Roboter",
    loading: "Lade...",
    reload: "Neuen Code anzeigen",
    verify: "Überprüfen",
    verificationRequired: "Überprüfung erforderlich!",
    verified: "Überprüft",
    verifying: "Wird überprüft...",
    waitAlert: "Überprüfung läuft... bitte warten.",
    cancel: "Abbrechen",
    close: "Überprüfungsfenster schließen",
    audioError: "Das Audio konnte nicht abgespielt werden. Lassen Sie einen neuen Code anzeigen, um es erneut zu versuchen.",
    codeImageAlt: "CAPTCHA-Bild des einzugebenden Codes",
    enterCodeFromImage: "Um zu bestätigen, dass Sie kein Roboter sind, geben Sie den Code aus dem Bild unten ein."
  };
  globalThis.$altcha.i18n.set("de", i18n$X);
  const i18n$W = {
    ariaLinkLabel: "Altcha (επίσημος ιστότοπος, ανοίγει σε νέα καρτέλα)",
    enterCode: "Εισαγάγετε κωδικό",
    enterCodeAria: "Εισαγάγετε τον κωδικό από την εικόνα. Πατήστε Space για να ακούσετε τον κωδικό.",
    error: "Η επαλήθευση απέτυχε. Δοκιμάστε ξανά αργότερα.",
    expired: "Η επαλήθευση έληξε. Δοκιμάστε ξανά.",
    footer: 'Προστατεύεται από το <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (επίσημος ιστότοπος, ανοίγει σε νέα καρτέλα)">ALTCHA</a>',
    getAudioChallenge: "Αναπαραγωγή του κωδικού σε ήχο",
    label: "Δεν είμαι ρομπότ",
    loading: "Φόρτωση...",
    reload: "Λήψη νέου κωδικού",
    verify: "Επαλήθευση",
    verificationRequired: "Απαιτείται έλεγχος!",
    verified: "Επαληθεύτηκε",
    verifying: "Γίνεται επαλήθευση...",
    waitAlert: "Γίνεται επαλήθευση... παρακαλώ περιμένετε.",
    cancel: "Ακύρωση",
    close: "Κλείσιμο παραθύρου επαλήθευσης",
    audioError: "Δεν ήταν δυνατή η αναπαραγωγή του ήχου. Λάβετε νέο κωδικό για να δοκιμάσετε ξανά.",
    codeImageAlt: "Εικόνα CAPTCHA του κωδικού προς εισαγωγή",
    enterCodeFromImage: "Για να επιβεβαιώσετε ότι δεν είστε ρομπότ, εισαγάγετε τον κωδικό από την παρακάτω εικόνα."
  };
  globalThis.$altcha.i18n.set("el", i18n$W);
  const i18n$V = {
    ariaLinkLabel: "Altcha (sitio web oficial, se abre en una nueva pestaña)",
    enterCode: "Introduce el código",
    enterCodeAria: "Introduce el código de la imagen. Pulsa Espacio para escuchar el código.",
    error: "Falló la verificación. Por favor intente nuevamente más tarde.",
    expired: "Verificación expirada. Por favor intente nuevamente.",
    footer: 'Protegido por <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (sitio web oficial, se abre en una nueva pestaña)">ALTCHA</a>',
    getAudioChallenge: "Reproducir el audio del código",
    label: "No soy un robot",
    loading: "Cargando...",
    reload: "Obtener un nuevo código",
    verify: "Verificar",
    verificationRequired: "¡Verificación requerida!",
    verified: "Verificado",
    verifying: "Verificando...",
    waitAlert: "Verificando... por favor espere.",
    cancel: "Cancelar",
    close: "Cerrar la ventana de verificación",
    audioError: "No se ha podido reproducir el audio. Obtén un nuevo código para volver a intentarlo.",
    codeImageAlt: "Imagen CAPTCHA del código que debes introducir",
    enterCodeFromImage: "Para confirmar que no eres un robot, introduce el código de la imagen de abajo."
  };
  globalThis.$altcha.i18n.set("es-es", i18n$V);
  const i18n$U = {
    ariaLinkLabel: "Altcha (sitio web oficial, se abre en una nueva pestaña)",
    enterCode: "Ingresa el código",
    enterCodeAria: "Ingresa el código de la imagen. Presiona Espacio para escuchar el código.",
    error: "Falló la verificación. Por favor vuelve a intentarlo más tarde.",
    expired: "La verificación expiró. Por favor inténtalo de nuevo.",
    footer: 'Protegido por <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (sitio web oficial, se abre en una nueva pestaña)">ALTCHA</a>',
    getAudioChallenge: "Reproducir el audio del código",
    label: "No soy un robot",
    loading: "Cargando...",
    reload: "Obtener un código nuevo",
    verify: "Verificar",
    verificationRequired: "¡Verificación requerida!",
    verified: "Verificado",
    verifying: "Verificando...",
    waitAlert: "Verificando... por favor espera.",
    cancel: "Cancelar",
    close: "Cerrar ventana de verificación",
    audioError: "No se pudo reproducir el audio. Obtén un código nuevo para volver a intentarlo.",
    codeImageAlt: "Imagen CAPTCHA del código que debes ingresar",
    enterCodeFromImage: "Para confirmar que no eres un robot, ingresa el código de la imagen a continuación."
  };
  globalThis.$altcha.i18n.set("es-419", i18n$U);
  const i18n$T = {
    ariaLinkLabel: "Altcha (ametlik veebisait, avaneb uuel vahelehel)",
    enterCode: "Sisesta kood",
    enterCodeAria: "Sisestage pildil olev kood. Koodi kuulamiseks vajutage tühikut.",
    error: "Kinnitamine ebaõnnestus. Proovi hiljem uuesti.",
    expired: "Kinnitamine aegus. Proovi uuesti.",
    footer: 'Kaitstud <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (ametlik veebisait, avaneb uuel vahelehel)">ALTCHA</a> poolt',
    getAudioChallenge: "Esita kood helina",
    label: "Ma ei ole robot",
    loading: "Laadimine...",
    reload: "Hangi uus kood",
    verify: "Kinnita",
    verificationRequired: "Kontroll on vajalik!",
    verified: "Kinnitatud",
    verifying: "Kinnitamine...",
    waitAlert: "Kinnitamine... palun oota.",
    cancel: "Tühista",
    close: "Sulge kinnitusaken",
    audioError: "Heli ei õnnestunud esitada. Proovimiseks hangi uus kood.",
    codeImageAlt: "Sisestatava koodi CAPTCHA-pilt",
    enterCodeFromImage: "Kinnitamaks, et te ei ole robot, sisestage alloleval pildil olev kood."
  };
  globalThis.$altcha.i18n.set("et", i18n$T);
  const i18n$S = {
    ariaLinkLabel: "Altcha (webgune ofiziala, fitxa berri batean irekitzen da)",
    enterCode: "Sartu kodea",
    enterCodeAria: "Idatzi irudiko kodea. Sakatu Espazioa kodea entzuteko.",
    error: "Egiaztatzeak huts egin du. Saiatu berriro geroago.",
    expired: "Egiaztatzea iraungi da. Saiatu berriro.",
    footer: '<a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (webgune ofiziala, fitxa berri batean irekitzen da)">ALTCHA</a>k babestuta',
    getAudioChallenge: "Erreproduzitu kodearen audioa",
    label: "Ez naiz robot bat",
    loading: "Kargatzen...",
    reload: "Lortu kode berri bat",
    verify: "Egiaztatu",
    verificationRequired: "Egiaztatzea beharrezkoa da!",
    verified: "Egiaztatuta",
    verifying: "Egiaztatzen...",
    waitAlert: "Egiaztatzen... itxaron mesedez.",
    cancel: "Utzi",
    close: "Itxi egiaztapen-leihoa",
    audioError: "Ezin izan da audioa erreproduzitu. Lortu kode berri bat berriro saiatzeko.",
    codeImageAlt: "Idatzi beharreko kodearen CAPTCHA irudia",
    enterCodeFromImage: "Robot bat ez zarela berresteko, idatzi beheko irudiko kodea."
  };
  globalThis.$altcha.i18n.set("eu", i18n$S);
  const i18n$R = {
    ariaLinkLabel: "Altcha (وب‌سایت رسمی، در برگه جدید باز می‌شود)",
    enterCode: "کد را وارد کنید",
    enterCodeAria: "کد داخل تصویر را وارد کنید. برای شنیدن کد، Space را فشار دهید.",
    error: "احراز هویت ناموفق بود. بعداً دوباره تلاش کنید.",
    expired: "احراز هویت منقضی شد. دوباره تلاش کنید.",
    footer: 'محافظت شده توسط <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (وب‌سایت رسمی، در برگه جدید باز می‌شود)">ALTCHA</a>',
    getAudioChallenge: "پخش صوتی کد",
    label: "من ربات نیستم",
    loading: "در حال بارگذاری...",
    reload: "دریافت کد جدید",
    verify: "تایید",
    verificationRequired: "احراز هویت لازم است!",
    verified: "تایید شد",
    verifying: "در حال تایید...",
    waitAlert: "در حال تایید... لطفا منتظر بمانید.",
    cancel: "لغو کردن",
    close: "بستن پنجره تأیید",
    audioError: "پخش صدا ممکن نشد. برای تلاش دوباره، کد جدید دریافت کنید.",
    codeImageAlt: "تصویر CAPTCHA کدی که باید وارد شود",
    enterCodeFromImage: "برای تأیید اینکه ربات نیستید، کد تصویر زیر را وارد کنید."
  };
  globalThis.$altcha.i18n.set("fa", i18n$R);
  const i18n$Q = {
    ariaLinkLabel: "Altcha (offiziell Websäit, gëtt an engem neien Tab opgemaach)",
    enterCode: "Code aginn",
    enterCodeAria: "Gitt de Code aus dem Bild an. Dréckt op d’Weltraumtast fir de Code ze héieren.",
    error: "Verifikatioun ass feelgeschloen. Probéiert méi spéit nach emol.",
    expired: "Verifikatioun ofgelaf. Probéiert nach emol.",
    footer: 'Geschützt vun <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (offiziell Websäit, gëtt an engem neien Tab opgemaach)">ALTCHA</a>',
    getAudioChallenge: "Code als Audio ofspillen",
    label: "Ech sinn keen Robot",
    loading: "Lueden...",
    reload: "Neie Code kréien",
    verify: "Verifizéieren",
    verificationRequired: "Verifikatioun néideg!",
    verified: "Verifizéiert",
    verifying: "Verifizéieren...",
    waitAlert: "Verifizéieren... waart wgl.",
    cancel: "Ofbriechen",
    close: "Verifikatiounsfënster zoumaachen",
    audioError: "D’Audio konnt net ofgespillt ginn. Kritt en neie Code, fir et nach eng Kéier ze probéieren.",
    codeImageAlt: "CAPTCHA-Bild vum Code fir anzeginn",
    enterCodeFromImage: "Fir ze bestätegen, datt dir keen Robot sidd, gitt de Code aus dem Bild hei drënner an."
  };
  globalThis.$altcha.i18n.set("lb", i18n$Q);
  const i18n$P = {
    ariaLinkLabel: "Altcha (virallinen verkkosivusto, avautuu uuteen välilehteen)",
    enterCode: "Syötä koodi",
    enterCodeAria: "Kirjoita kuvassa näkyvä koodi. Paina välilyöntiä kuullaksesi koodin.",
    error: "Varmennus epäonnistui. Yritä myöhemmin uudelleen.",
    expired: "Varmennus vanhentui. Yritä uudelleen.",
    footer: 'Suojattu <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (virallinen verkkosivusto, avautuu uuteen välilehteen)">ALTCHA</a>:lla',
    getAudioChallenge: "Toista koodi äänenä",
    label: "En ole robotti",
    loading: "Ladataan...",
    reload: "Hae uusi koodi",
    verify: "Vahvista",
    verificationRequired: "Vahvistus vaaditaan!",
    verified: "Vahvistettu",
    verifying: "Vahvistetaan...",
    waitAlert: "Vahvistetaan... odota hetki.",
    cancel: "Peruuta",
    close: "Sulje vahvistusikkuna",
    audioError: "Ääntä ei voitu toistaa. Hae uusi koodi ja yritä uudelleen.",
    codeImageAlt: "CAPTCHA-kuva syötettävästä koodista",
    enterCodeFromImage: "Vahvista, ettet ole robotti, syöttämällä alla olevan kuvan koodi."
  };
  globalThis.$altcha.i18n.set("fi", i18n$P);
  const i18n$O = {
    ariaLinkLabel: "Altcha (site officiel, s’ouvre dans un nouvel onglet)",
    enterCode: "Entrez le code",
    enterCodeAria: "Entrez le code de l’image. Appuyez sur la barre d’espace pour écouter le code.",
    error: "Échec de la vérification. Réessayez plus tard.",
    expired: "La vérification a expiré. Réessayez.",
    footer: 'Protégé par <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (site officiel, s’ouvre dans un nouvel onglet)">ALTCHA</a>',
    getAudioChallenge: "Démarrer la lecture audio du code",
    label: "Je ne suis pas un robot",
    loading: "Chargement...",
    reload: "Afficher un nouveau code",
    verify: "Vérifier",
    verificationRequired: "Vérification requise !",
    verified: "Vérifié",
    verifying: "Vérification en cours...",
    waitAlert: "Vérification en cours... veuillez patienter.",
    cancel: "Annuler",
    close: "Fermer la fenêtre de vérification",
    audioError: "Impossible de lire l’audio. Affichez un nouveau code pour réessayer.",
    codeImageAlt: "Image CAPTCHA du code à saisir",
    enterCodeFromImage: "Pour confirmer que vous n’êtes pas un robot, entrez le code de l’image ci-dessous."
  };
  globalThis.$altcha.i18n.set("fr-ca", i18n$O);
  const i18n$N = {
    ariaLinkLabel: "Altcha (site officiel, s’ouvre dans un nouvel onglet)",
    enterCode: "Entrez le code",
    enterCodeAria: "Entrez le code de l’image. Appuyez sur Espace pour écouter le code.",
    error: "Échec de la vérification. Essayez à nouveau plus tard.",
    expired: "La vérification a expiré. Essayez à nouveau.",
    footer: 'Protégé par <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (site officiel, s’ouvre dans un nouvel onglet)">ALTCHA</a>',
    getAudioChallenge: "Démarrer la lecture audio du code",
    label: "Je ne suis pas un robot",
    loading: "Chargement...",
    reload: "Afficher un nouveau code",
    verify: "Vérifier",
    verificationRequired: "Vérification requise !",
    verified: "Vérifié",
    verifying: "Vérification en cours...",
    waitAlert: "Vérification en cours... veuillez patienter.",
    cancel: "Annuler",
    close: "Fermer la fenêtre de vérification",
    audioError: "Impossible de lire l’audio. Affichez un nouveau code pour réessayer.",
    codeImageAlt: "Image CAPTCHA du code à saisir",
    enterCodeFromImage: "Pour confirmer que vous n’êtes pas un robot, entrez le code de l’image ci-dessous."
  };
  globalThis.$altcha.i18n.set("fr-fr", i18n$N);
  const i18n$M = {
    ariaLinkLabel: "Altcha (láithreán gréasáin oifigiúil, osclaítear i gcluaisín nua é)",
    enterCode: "Iontráil cód",
    enterCodeAria: "Cuir isteach an cód ón íomhá. Brúigh Spás chun an cód a chloisteáil.",
    error: "Theip ar an bhfíorú. Bain triail eile as níos déanaí.",
    expired: "Tá an fíorú as feidhm. Bain triail eile as.",
    footer: 'Cosanta ag <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (láithreán gréasáin oifigiúil, osclaítear i gcluaisín nua é)">ALTCHA</a>',
    getAudioChallenge: "Seinn fuaim an chóid",
    label: "Níl mé i mo róbat",
    loading: "Á luchtú...",
    reload: "Faigh cód nua",
    verify: "Fíoraigh",
    verificationRequired: "Fíorú riachtanach!",
    verified: "Fíoraithe",
    verifying: "Fíorú ar siúl...",
    waitAlert: "Fíorú ar siúl... fan go fóill.",
    cancel: "Cealaigh",
    close: "Dún an fhuinneog fíoraithe",
    audioError: "Níorbh fhéidir an fhuaim a sheinm. Faigh cód nua chun triail eile a bhaint as.",
    codeImageAlt: "Íomhá CAPTCHA den chód le cur isteach",
    enterCodeFromImage: "Chun a dhearbhú nach róbat thú, cuir isteach an cód ón íomhá thíos."
  };
  globalThis.$altcha.i18n.set("ga", i18n$M);
  const i18n$L = {
    ariaLinkLabel: "Altcha (službena web stranica, otvara se u novoj kartici)",
    enterCode: "Unesite kod",
    enterCodeAria: "Unesite kod sa slike. Pritisnite razmaknicu da biste čuli kod.",
    error: "Provjera nije uspjela. Molimo pokušajte kasnije.",
    expired: "Provjera je istekla. Molimo pokušajte ponovo.",
    footer: 'Zaštićeno od strane <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (službena web stranica, otvara se u novoj kartici)">ALTCHA</a>',
    getAudioChallenge: "Reproduciraj zvučni zapis koda",
    label: "Ja nisam robot",
    loading: "Učitavanje...",
    reload: "Prikaži novi kod",
    verify: "Provjeri",
    verificationRequired: "Potrebna je provjera!",
    verified: "Provjereno",
    verifying: "Provjeravanje...",
    waitAlert: "Provjera je u tijeku... molimo pričekajte.",
    cancel: "Odustani",
    close: "Zatvori prozor provjere",
    audioError: "Zvučni zapis nije moguće reproducirati. Prikažite novi kod i pokušajte ponovno.",
    codeImageAlt: "CAPTCHA slika koda za unos",
    enterCodeFromImage: "Da biste potvrdili da niste robot, unesite kod sa slike ispod."
  };
  globalThis.$altcha.i18n.set("hr", i18n$L);
  const i18n$K = {
    ariaLinkLabel: "Altcha (hivatalos weboldal, új lapon nyílik meg)",
    enterCode: "Írja be a kódot",
    enterCodeAria: "Írja be a képen látható kódot. Nyomja meg a Szóköz billentyűt a kód meghallgatásához.",
    error: "A hitelesítés nem sikerült. Próbáld meg később újra.",
    expired: "A hitelesítés lejárt. Próbáld újra.",
    footer: 'Védve a következő által: <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (hivatalos weboldal, új lapon nyílik meg)">ALTCHA</a>',
    getAudioChallenge: "A kód lejátszása hangként",
    label: "Nem vagyok robot",
    loading: "Betöltés...",
    reload: "Új kód kérése",
    verify: "Ellenőrzés",
    verificationRequired: "Ellenőrzés szükséges!",
    verified: "Ellenőrizve",
    verifying: "Ellenőrzés folyamatban...",
    waitAlert: "Ellenőrzés folyamatban... kérlek várj.",
    cancel: "Mégse",
    close: "Ellenőrző ablak bezárása",
    audioError: "A hangot nem sikerült lejátszani. Kérjen új kódot az újrapróbálkozáshoz.",
    codeImageAlt: "CAPTCHA-kép a beírandó kóddal",
    enterCodeFromImage: "Annak megerősítéséhez, hogy nem robot, adja meg az alábbi képen látható kódot."
  };
  globalThis.$altcha.i18n.set("hu", i18n$K);
  const i18n$J = {
    ariaLinkLabel: "Altcha (opinber vefsíða, opnast í nýjum flipa)",
    enterCode: "Sláðu inn kóða",
    enterCodeAria: "Sláðu inn kóðann af myndinni. Ýttu á Space til að heyra kóðann.",
    error: "Staðfesting mistókst. Reyndu aftur síðar.",
    expired: "Staðfesting er útrunnin. Reyndu aftur.",
    footer: 'Verndað af <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (opinber vefsíða, opnast í nýjum flipa)">ALTCHA</a>',
    getAudioChallenge: "Spila kóðann sem hljóð",
    label: "Ég er ekki robot",
    loading: "Hleður...",
    reload: "Fá nýjan kóða",
    verify: "Staðfesta",
    verificationRequired: "Staðfesting er nauðsynleg!",
    verified: "Staðfest",
    verifying: "Að staðfesta...",
    waitAlert: "Að staðfesta... vinsamlegast bíða.",
    cancel: "Hætta við",
    close: "Loka staðfestingarglugga",
    audioError: "Ekki tókst að spila hljóðið. Fáðu nýjan kóða til að reyna aftur.",
    codeImageAlt: "CAPTCHA-mynd af kóðanum sem á að slá inn",
    enterCodeFromImage: "Til að staðfesta að þú sért ekki robot skaltu slá inn kóðann af myndinni hér að neðan."
  };
  globalThis.$altcha.i18n.set("is", i18n$J);
  const i18n$I = {
    ariaLinkLabel: "Altcha (sito ufficiale, si apre in una nuova scheda)",
    enterCode: "Inserisci il codice",
    enterCodeAria: "Inserisci il codice dell’immagine. Premi Spazio per ascoltare il codice.",
    error: "Verifica fallita. Riprova più tardi.",
    expired: "Verifica scaduta. Riprova.",
    footer: 'Protetto da <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (sito ufficiale, si apre in una nuova scheda)">ALTCHA</a>',
    getAudioChallenge: "Riproduci l’audio del codice",
    label: "Non sono un robot",
    loading: "Caricamento...",
    reload: "Ottieni un nuovo codice",
    verify: "Verifica",
    verificationRequired: "Verifica richiesta!",
    verified: "Verificato",
    verifying: "Verifica in corso...",
    waitAlert: "Verifica in corso... attendere.",
    cancel: "Annulla",
    close: "Chiudi la finestra di verifica",
    audioError: "Impossibile riprodurre l’audio. Ottieni un nuovo codice per riprovare.",
    codeImageAlt: "Immagine CAPTCHA del codice da inserire",
    enterCodeFromImage: "Per confermare che non sei un robot, inserisci il codice dell’immagine sottostante."
  };
  globalThis.$altcha.i18n.set("it", i18n$I);
  const i18n$H = {
    ariaLinkLabel: "Altcha (oficiali svetainė, atsidaro naujame skirtuke)",
    enterCode: "Įveskite kodą",
    enterCodeAria: "Įveskite kodą iš paveikslėlio. Paspauskite tarpo klavišą, kad išgirstumėte kodą.",
    error: "Patvirtinimas nepavyko. Bandykite vėliau.",
    expired: "Patvirtinimo laikas baigėsi. Bandykite dar kartą.",
    footer: 'Apsaugota <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (oficiali svetainė, atsidaro naujame skirtuke)">ALTCHA</a>',
    getAudioChallenge: "Paleisti kodo garso įrašą",
    label: "Aš nesu robotas",
    loading: "Įkeliama...",
    reload: "Gauti naują kodą",
    verify: "Patvirtinti",
    verificationRequired: "Reikalingas patvirtinimas!",
    verified: "Patvirtinta",
    verifying: "Tikrinama...",
    waitAlert: "Tikrinama... prašome palaukti.",
    cancel: "Atšaukti",
    close: "Uždaryti patvirtinimo langą",
    audioError: "Nepavyko paleisti garso įrašo. Gaukite naują kodą ir bandykite dar kartą.",
    codeImageAlt: "Įvestino kodo CAPTCHA paveikslėlis",
    enterCodeFromImage: "Norėdami patvirtinti, kad nesate robotas, įveskite kodą iš paveikslėlio žemiau."
  };
  globalThis.$altcha.i18n.set("lt", i18n$H);
  const i18n$G = {
    ariaLinkLabel: "Altcha (oficiālā tīmekļa vietne, atveras jaunā cilnē)",
    enterCode: "Ievadiet kodu",
    enterCodeAria: "Ievadiet kodu no attēla. Nospiediet atstarpes taustiņu, lai noklausītos kodu.",
    error: "Verifikācija neizdevās. Mēģiniet vēlāk vēlreiz.",
    expired: "Verifikācijas laiks ir beidzies. Mēģiniet vēlreiz.",
    footer: 'Aizsargāts ar <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (oficiālā tīmekļa vietne, atveras jaunā cilnē)">ALTCHA</a>',
    getAudioChallenge: "Atskaņot koda audio",
    label: "Es neesmu robots",
    loading: "Notiek ielāde...",
    reload: "Saņemt jaunu kodu",
    verify: "Verificēt",
    verificationRequired: "Nepieciešama verifikācija!",
    verified: "Verificēts",
    verifying: "Notiek verifikācija...",
    waitAlert: "Notiek verifikācija... lūdzu, uzgaidiet.",
    cancel: "Atcelt",
    close: "Aizvērt verifikācijas logu",
    audioError: "Audio nevarēja atskaņot. Saņemiet jaunu kodu, lai mēģinātu vēlreiz.",
    codeImageAlt: "Ievadāmā koda CAPTCHA attēls",
    enterCodeFromImage: "Lai apstiprinātu, ka neesat robots, ievadiet kodu no zemāk redzamā attēla."
  };
  globalThis.$altcha.i18n.set("lv", i18n$G);
  const i18n$F = {
    ariaLinkLabel: "Altcha (zvanična web stranica, otvara se u novoj kartici)",
    enterCode: "Unesite kod",
    enterCodeAria: "Unesite kod sa slike. Pritisnite Space da biste čuli kod.",
    error: "Verifikacija nije uspjela. Pokušajte ponovo kasnije.",
    expired: "Verifikacija je istekla. Pokušajte ponovo.",
    footer: 'Zaštićeno putem <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (zvanična web stranica, otvara se u novoj kartici)">ALTCHA</a>',
    getAudioChallenge: "Pusti audio zapis koda",
    label: "Nijesam robot",
    loading: "Učitavanje...",
    reload: "Prikaži novi kod",
    verify: "Verifikuj",
    verificationRequired: "Potrebna je verifikacija!",
    verified: "Verifikovano",
    verifying: "Verifikacija u toku...",
    waitAlert: "Verifikujem... molimo sačekajte.",
    cancel: "Odustani",
    close: "Zatvori prozor za provjeru",
    audioError: "Audio zapis nije moguće pustiti. Prikažite novi kod i pokušajte ponovo.",
    codeImageAlt: "CAPTCHA slika koda za unos",
    enterCodeFromImage: "Da biste potvrdili da nijeste robot, unesite kod sa slike ispod."
  };
  globalThis.$altcha.i18n.set("me", i18n$F);
  const i18n$E = {
    ariaLinkLabel: "Altcha (официјален веб-сајт, се отвора во ново јазиче)",
    enterCode: "Внесете код",
    enterCodeAria: "Внесете го кодот од сликата. Притиснете Space за да го слушнете кодот.",
    error: "Проверката не успеа. Обидете се подоцна.",
    expired: "Проверката истече. Обидете се повторно.",
    footer: 'Заштитено со <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (официјален веб-сајт, се отвора во ново јазиче)">ALTCHA</a>',
    getAudioChallenge: "Пушти го аудиото на кодот",
    label: "Јас не сум робот",
    loading: "Се вчитува...",
    reload: "Добијте нов код",
    verify: "Провери",
    verificationRequired: "Потребна е проверка!",
    verified: "Потврдено",
    verifying: "Се проверува...",
    waitAlert: "Се проверува... ве молиме почекајте.",
    cancel: "Откажи",
    close: "Затвори го прозорецот за верификација",
    audioError: "Аудиото не може да се пушти. Добијте нов код за да се обидете повторно.",
    codeImageAlt: "CAPTCHA слика на кодот за внесување",
    enterCodeFromImage: "За да потврдите дека не сте робот, внесете го кодот од сликата подолу."
  };
  globalThis.$altcha.i18n.set("mk", i18n$E);
  const i18n$D = {
    ariaLinkLabel: "Altcha (sit uffiċjali, jinfetaħ f’tab ġdida)",
    enterCode: "Idħol il-kodiċi",
    enterCodeAria: "Daħħal il-kodiċi mill-immaġni. Agħfas Spazju biex tisma’ l-kodiċi.",
    error: "Il-verifika falliet. Erġa’ pprova aktar tard.",
    expired: "Il-verifika skadiet. Erġa’ pprova.",
    footer: 'Protett minn <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (sit uffiċjali, jinfetaħ f’tab ġdida)">ALTCHA</a>',
    getAudioChallenge: "Indaqq l-awdjo tal-kodiċi",
    label: "M’inix robot",
    loading: "Qed jitgħabba...",
    reload: "Ikseb kodiċi ġdid",
    verify: "Ivverifika",
    verificationRequired: "Verifika meħtieġa!",
    verified: "Ivverifikat",
    verifying: "Verifika għaddejja...",
    waitAlert: "Verifika għaddejja... stenna ftit.",
    cancel: "Ikkanċella",
    close: "Agħlaq it-tieqa tal-verifika",
    audioError: "L-awdjo ma setax jindaqq. Ikseb kodiċi ġdid biex terġa’ tipprova.",
    codeImageAlt: "Immaġni CAPTCHA tal-kodiċi li trid iddaħħal",
    enterCodeFromImage: "Biex tikkonferma li m’intix robot, daħħal il-kodiċi mill-immaġni hawn taħt."
  };
  globalThis.$altcha.i18n.set("mt", i18n$D);
  const i18n$C = {
    ariaLinkLabel: "Altcha (offisiell nettside, åpnes i ny fane)",
    enterCode: "Skriv inn kode",
    enterCodeAria: "Skriv inn koden fra bildet. Trykk på Space for å høre koden.",
    error: "Verifisering mislyktes. Prøv igjen senere.",
    expired: "Verifiseringen utløp. Prøv igjen.",
    footer: 'Beskyttet av <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (offisiell nettside, åpnes i ny fane)">ALTCHA</a>',
    getAudioChallenge: "Spill av koden som lyd",
    label: "Jeg er ikke en robot",
    loading: "Laster...",
    reload: "Få en ny kode",
    verify: "Verifiser",
    verificationRequired: "Verifisering kreves!",
    verified: "Verifisert",
    verifying: "Verifiserer...",
    waitAlert: "Verifiserer... vennligst vent.",
    cancel: "Avbryt",
    close: "Lukk verifiseringsvinduet",
    audioError: "Lyden kunne ikke spilles av. Få en ny kode for å prøve igjen.",
    codeImageAlt: "CAPTCHA-bilde av koden som skal skrives inn",
    enterCodeFromImage: "For å bekrefte at du ikke er en robot, skriv inn koden fra bildet nedenfor."
  };
  globalThis.$altcha.i18n.set("nb", i18n$C);
  const i18n$B = {
    ariaLinkLabel: "Altcha (officiële website, opent in een nieuw tabblad)",
    enterCode: "Voer code in",
    enterCodeAria: "Voer de code uit de afbeelding in. Druk op Spatie om de code te horen.",
    error: "Verificatie mislukt. Probeer het later opnieuw.",
    expired: "Verificatie verlopen. Probeer het opnieuw.",
    footer: 'Beschermd door <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (officiële website, opent in een nieuw tabblad)">ALTCHA</a>',
    getAudioChallenge: "Code als audio afspelen",
    label: "Ik ben geen robot",
    loading: "Laden...",
    reload: "Nieuwe code ophalen",
    verify: "Verifiëren",
    verificationRequired: "Verificatie vereist!",
    verified: "Geverifieerd",
    verifying: "Bezig met verifiëren...",
    waitAlert: "Bezig met verifiëren... even geduld a.u.b.",
    cancel: "Annuleren",
    close: "Verificatievenster sluiten",
    audioError: "De audio kon niet worden afgespeeld. Haal een nieuwe code op om het opnieuw te proberen.",
    codeImageAlt: "CAPTCHA-afbeelding van de in te voeren code",
    enterCodeFromImage: "Om te bevestigen dat u geen robot bent, voert u de code uit de onderstaande afbeelding in."
  };
  globalThis.$altcha.i18n.set("nl", i18n$B);
  const i18n$A = {
    ariaLinkLabel: "Altcha (oficjalna strona internetowa, otwiera się w nowej karcie)",
    enterCode: "Wprowadź kod",
    enterCodeAria: "Wpisz kod z obrazka. Naciśnij Spację, aby odsłuchać kod.",
    error: "Weryfikacja nie powiodła się. Spróbuj ponownie później.",
    expired: "Weryfikacja wygasła. Spróbuj ponownie.",
    footer: 'Chronione przez <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (oficjalna strona internetowa, otwiera się w nowej karcie)">ALTCHA</a>',
    getAudioChallenge: "Odtwórz kod w formie dźwiękowej",
    label: "Nie jestem robotem",
    loading: "Ładowanie...",
    reload: "Pokaż nowy kod",
    verify: "Zweryfikuj",
    verificationRequired: "Wymagana weryfikacja!",
    verified: "Zweryfikowano",
    verifying: "Weryfikacja...",
    waitAlert: "Trwa weryfikacja... proszę czekać.",
    cancel: "Anuluj",
    close: "Zamknij okno weryfikacji",
    audioError: "Nie udało się odtworzyć dźwięku. Pokaż nowy kod, aby spróbować ponownie.",
    codeImageAlt: "Obrazek CAPTCHA z kodem do wpisania",
    enterCodeFromImage: "Aby potwierdzić, że nie jesteś robotem, wprowadź kod z poniższego obrazka."
  };
  globalThis.$altcha.i18n.set("pl", i18n$A);
  const i18n$z = {
    ariaLinkLabel: "Altcha (site oficial, abre num novo separador)",
    enterCode: "Introduza o código",
    enterCodeAria: "Introduza o código da imagem. Prima Espaço para ouvir o código.",
    error: "A verificação falhou. Por favor, tente novamente mais tarde.",
    expired: "Verificação expirada. Por favor, tente novamente.",
    footer: 'Protegido por <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (site oficial, abre num novo separador)">ALTCHA</a>',
    getAudioChallenge: "Reproduzir o áudio do código",
    label: "Não sou um robô",
    loading: "A carregar...",
    reload: "Obter um novo código",
    verify: "Verificar",
    verificationRequired: "Verificação necessária!",
    verified: "Verificado",
    verifying: "A verificar...",
    waitAlert: "A verificar... por favor aguarde.",
    cancel: "Cancelar",
    close: "Fechar janela de verificação",
    audioError: "Não foi possível reproduzir o áudio. Obtenha um novo código para tentar novamente.",
    codeImageAlt: "Imagem CAPTCHA do código a introduzir",
    enterCodeFromImage: "Para confirmar que não é um robô, introduza o código da imagem abaixo."
  };
  globalThis.$altcha.i18n.set("pt-pt", i18n$z);
  const i18n$y = {
    ariaLinkLabel: "Altcha (site oficial, abre em uma nova aba)",
    enterCode: "Digite o código",
    enterCodeAria: "Digite o código da imagem. Pressione Espaço para ouvir o código.",
    error: "Falha na verificação. Por favor, tente novamente mais tarde.",
    expired: "Verificação expirada. Por favor, tente novamente.",
    footer: 'Protegido por <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (site oficial, abre em uma nova aba)">ALTCHA</a>',
    getAudioChallenge: "Reproduzir o áudio do código",
    label: "Eu não sou um robô",
    loading: "Carregando...",
    reload: "Gerar um novo código",
    verify: "Verificar",
    verificationRequired: "Verificação necessária!",
    verified: "Verificado",
    verifying: "Verificando...",
    waitAlert: "Verificando... por favor aguarde.",
    cancel: "Cancelar",
    close: "Fechar janela de verificação",
    audioError: "Não foi possível reproduzir o áudio. Gere um novo código para tentar novamente.",
    codeImageAlt: "Imagem CAPTCHA do código a digitar",
    enterCodeFromImage: "Para confirmar que você não é um robô, digite o código da imagem abaixo."
  };
  globalThis.$altcha.i18n.set("pt-br", i18n$y);
  const i18n$x = {
    ariaLinkLabel: "Altcha (site oficial, se deschide într-o filă nouă)",
    enterCode: "Introduceți codul",
    enterCodeAria: "Introduceți codul din imagine. Apăsați Spațiu pentru a asculta codul.",
    error: "Verificarea a eșuat. Încearcă din nou mai târziu.",
    expired: "Verificarea a expirat. Încearcă din nou.",
    footer: 'Protejat de <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (site oficial, se deschide într-o filă nouă)">ALTCHA</a>',
    getAudioChallenge: "Redați codul audio",
    label: "Nu sunt un robot",
    loading: "Se încarcă...",
    reload: "Obțineți un cod nou",
    verify: "Verifică",
    verificationRequired: "Verificare necesară!",
    verified: "Verificat",
    verifying: "Se verifică...",
    waitAlert: "Se verifică... te rugăm să aștepți.",
    cancel: "Anulare",
    close: "Închideți fereastra de verificare",
    audioError: "Codul audio nu a putut fi redat. Obțineți un cod nou pentru a încerca din nou.",
    codeImageAlt: "Imagine CAPTCHA cu codul de introdus",
    enterCodeFromImage: "Pentru a confirma că nu sunteți un robot, introduceți codul din imaginea de mai jos."
  };
  globalThis.$altcha.i18n.set("ro", i18n$x);
  const i18n$w = {
    ariaLinkLabel: "Altcha (официальный сайт, откроется в новой вкладке)",
    enterCode: "Введите код",
    enterCodeAria: "Введите код с изображения. Нажмите пробел, чтобы прослушать код.",
    error: "Ошибка верификации. Попробуйте позже.",
    expired: "Срок действия верификации истек. Попробуйте снова.",
    footer: 'Защищено <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (официальный сайт, откроется в новой вкладке)">ALTCHA</a>',
    getAudioChallenge: "Воспроизвести код в аудиоформате",
    label: "Я не робот",
    loading: "Загрузка...",
    reload: "Получить новый код",
    verify: "Проверить",
    verificationRequired: "Требуется проверка!",
    verified: "Проверено",
    verifying: "Идет проверка...",
    waitAlert: "Идет проверка... Пожалуйста, подождите.",
    cancel: "Отмена",
    close: "Закрыть окно проверки",
    audioError: "Не удалось воспроизвести аудио. Получите новый код, чтобы попробовать снова.",
    codeImageAlt: "CAPTCHA-изображение с кодом для ввода",
    enterCodeFromImage: "Чтобы подтвердить, что вы не робот, введите код с изображения ниже."
  };
  globalThis.$altcha.i18n.set("ru", i18n$w);
  const i18n$v = {
    ariaLinkLabel: "Altcha (oficiálna webová stránka, otvorí sa na novej karte)",
    enterCode: "Zadajte kód",
    enterCodeAria: "Zadajte kód z obrázka. Stlačením medzerníka si kód vypočujete.",
    error: "Verifikácia zlyhala. Skúste to znova neskôr.",
    expired: "Verifikácia vypršala. Skúste to znova.",
    footer: 'Chránené <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (oficiálna webová stránka, otvorí sa na novej karte)">ALTCHA</a>',
    getAudioChallenge: "Prehrať zvukový kód",
    label: "Nie som robot",
    loading: "Načítava sa...",
    reload: "Získať nový kód",
    verify: "Verifikovať",
    verificationRequired: "Vyžaduje sa overenie!",
    verified: "Verifikované",
    verifying: "Prebieha verifikácia...",
    waitAlert: "Prebieha verifikácia... prosím čakajte.",
    cancel: "Zrušiť",
    close: "Zavrieť okno overenia",
    audioError: "Zvuk sa nepodarilo prehrať. Získajte nový kód a skúste to znova.",
    codeImageAlt: "Obrázok CAPTCHA s kódom na zadanie",
    enterCodeFromImage: "Na potvrdenie, že nie ste robot, zadajte kód z obrázka nižšie."
  };
  globalThis.$altcha.i18n.set("sk", i18n$v);
  const i18n$u = {
    ariaLinkLabel: "Altcha (uradna spletna stran, odpre se v novem zavihku)",
    enterCode: "Vnesite kodo",
    enterCodeAria: "Vnesite kodo s slike. Pritisnite preslednico, da slišite kodo.",
    error: "Preverjanje ni uspelo. Poskusite znova kasneje.",
    expired: "Preverjanje je poteklo. Poskusite znova.",
    footer: 'Zaščiteno z <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (uradna spletna stran, odpre se v novem zavihku)">ALTCHA</a>',
    getAudioChallenge: "Predvajaj zvočni posnetek kode",
    label: "Nisem robot",
    loading: "Nalagam...",
    reload: "Pridobi novo kodo",
    verify: "Preveri",
    verificationRequired: "Potrebna je preveritev!",
    verified: "Preverjeno",
    verifying: "Preverjanje...",
    waitAlert: "Preverjanje... prosim počakajte.",
    cancel: "Preklic",
    close: "Zapri okno za preverjanje",
    audioError: "Zvočnega posnetka ni bilo mogoče predvajati. Pridobite novo kodo in poskusite znova.",
    codeImageAlt: "Slika CAPTCHA s kodo za vnos",
    enterCodeFromImage: "Da potrdite, da niste robot, vnesite kodo s slike spodaj."
  };
  globalThis.$altcha.i18n.set("sl", i18n$u);
  const i18n$t = {
    ariaLinkLabel: "Altcha (faqja zyrtare, hapet në skedë të re)",
    enterCode: "Fut kodin",
    enterCodeAria: "Fusni kodin nga imazhi. Shtypni Hapësirë për të dëgjuar kodin.",
    error: "Verifikimi dështoi. Provoni përsëri më vonë.",
    expired: "Verifikimi ka skaduar. Provoni përsëri.",
    footer: 'I mbrojtur nga <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (faqja zyrtare, hapet në skedë të re)">ALTCHA</a>',
    getAudioChallenge: "Luaj kodin në audio",
    label: "Unë nuk jam një robot",
    loading: "Duke u ngarkuar...",
    reload: "Merr një kod të ri",
    verify: "Verifiko",
    verificationRequired: "Kërkohet verifikimi!",
    verified: "I verifikuar",
    verifying: "Duke verifikuar...",
    waitAlert: "Duke verifikuar... ju lutem prisni.",
    cancel: "Anuloje",
    close: "Mbyll dritaren e verifikimit",
    audioError: "Audio nuk mund të luhej. Merrni një kod të ri për të provuar përsëri.",
    codeImageAlt: "Imazh CAPTCHA i kodit për t’u futur",
    enterCodeFromImage: "Për të konfirmuar që nuk jeni një robot, fusni kodin nga imazhi më poshtë."
  };
  globalThis.$altcha.i18n.set("sq", i18n$t);
  const i18n$s = {
    ariaLinkLabel: "Altcha (zvanična web stranica, otvara se u novoj kartici)",
    enterCode: "Unesite kod",
    enterCodeAria: "Unesite kod sa slike. Pritisnite Space da biste čuli kod.",
    error: "Verifikacija nije uspela. Pokušajte ponovo kasnije.",
    expired: "Verifikacija je istekla. Pokušajte ponovo.",
    footer: 'Zaštićeno od strane <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (zvanična web stranica, otvara se u novoj kartici)">ALTCHA</a>',
    getAudioChallenge: "Pusti zvučni zapis koda",
    label: "Nisam robot",
    loading: "Učitavanje...",
    reload: "Dobij novi kod",
    verify: "Verifikuj",
    verificationRequired: "Verifikacija je obavezna!",
    verified: "Verifikovano",
    verifying: "Verifikacija u toku...",
    waitAlert: "Verifikacija u toku... molimo vas da sačekate.",
    cancel: "Otkaži",
    close: "Zatvori prozor za verifikaciju",
    audioError: "Zvučni zapis nije moguće pustiti. Dobijte novi kod da biste pokušali ponovo.",
    codeImageAlt: "CAPTCHA slika koda za unos",
    enterCodeFromImage: "Da biste potvrdili da niste robot, unesite kod sa slike ispod."
  };
  globalThis.$altcha.i18n.set("sr", i18n$s);
  const i18n$r = {
    ariaLinkLabel: "Altcha (officiell webbplats, öppnas i ny flik)",
    enterCode: "Ange kod",
    enterCodeAria: "Ange koden från bilden. Tryck på mellanslag för att höra koden.",
    error: "Verifiering misslyckades. Försök igen senare.",
    expired: "Verifieringen har gått ut. Försök igen.",
    footer: 'Skyddad av <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (officiell webbplats, öppnas i ny flik)">ALTCHA</a>',
    getAudioChallenge: "Spela upp koden som ljud",
    label: "Jag är inte en robot",
    loading: "Laddar...",
    reload: "Hämta en ny kod",
    verify: "Verifiera",
    verificationRequired: "Verifiering krävs!",
    verified: "Verifierad",
    verifying: "Verifierar...",
    waitAlert: "Verifierar... vänligen vänta.",
    cancel: "Avbryt",
    close: "Stäng verifieringsfönstret",
    audioError: "Ljudet kunde inte spelas upp. Hämta en ny kod för att försöka igen.",
    codeImageAlt: "CAPTCHA-bild med koden att ange",
    enterCodeFromImage: "För att bekräfta att du inte är en robot, ange koden från bilden nedan."
  };
  globalThis.$altcha.i18n.set("sv", i18n$r);
  const i18n$q = {
    ariaLinkLabel: "Altcha (resmi web sitesi, yeni sekmede açılır)",
    enterCode: "Kodu girin",
    enterCodeAria: "Resimdeki kodu girin. Kodu dinlemek için Boşluk tuşuna basın.",
    error: "Doğrulama başarısız oldu. Lütfen daha sonra tekrar deneyin.",
    expired: "Doğrulama süresi doldu. Lütfen tekrar deneyin.",
    footer: 'ALTCHA tarafından korunuyor <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (resmi web sitesi, yeni sekmede açılır)">ALTCHA</a>',
    getAudioChallenge: "Kodu sesli oynat",
    label: "Ben robot değilim",
    loading: "Yükleniyor...",
    reload: "Yeni kod al",
    verify: "Doğrula",
    verificationRequired: "Doğrulama gerekli!",
    verified: "Doğrulandı",
    verifying: "Doğrulama yapılıyor...",
    waitAlert: "Doğrulama yapılıyor... lütfen bekleyin.",
    cancel: "İptal",
    close: "Doğrulama penceresini kapat",
    audioError: "Ses oynatılamadı. Tekrar denemek için yeni kod alın.",
    codeImageAlt: "Girilecek kodun CAPTCHA resmi",
    enterCodeFromImage: "Robot olmadığınızı doğrulamak için lütfen aşağıdaki resimdeki kodu girin."
  };
  globalThis.$altcha.i18n.set("tr", i18n$q);
  const i18n$p = {
    ariaLinkLabel: "Altcha (офіційний сайт, відкриється в новій вкладці)",
    enterCode: "Введіть код",
    enterCodeAria: "Введіть код із зображення. Натисніть пробіл, щоб прослухати код.",
    error: "Перевірка не вдалася. Спробуйте пізніше.",
    expired: "Перевірка прострочена. Спробуйте знову.",
    footer: 'Захищено <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (офіційний сайт, відкриється в новій вкладці)">ALTCHA</a>',
    getAudioChallenge: "Відтворити код в аудіоформаті",
    label: "Я не робот",
    loading: "Завантаження...",
    reload: "Отримати новий код",
    verify: "Перевірити",
    verificationRequired: "Потрібна перевірка!",
    verified: "Перевірено",
    verifying: "Перевіряється...",
    waitAlert: "Перевірка... будь ласка, зачекайте.",
    cancel: "Скасувати",
    close: "Закрити вікно перевірки",
    audioError: "Не вдалося відтворити аудіо. Отримайте новий код, щоб спробувати ще раз.",
    codeImageAlt: "CAPTCHA-зображення з кодом для введення",
    enterCodeFromImage: "Щоб підтвердити, що ви не робот, введіть код із зображення нижче."
  };
  globalThis.$altcha.i18n.set("uk", i18n$p);
  const i18n$o = {
    ariaLinkLabel: "Altcha (amptelike webwerf, open in nuwe oortjie)",
    enterCode: "Voer kode in",
    enterCodeAria: "Voer die kode van die prentjie in. Druk Spasie om die kode te hoor.",
    error: "Verifikasie het misluk. Probeer later weer.",
    expired: "Verifikasie het verval. Probeer weer.",
    footer: 'Beskerm deur <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (amptelike webwerf, open in nuwe oortjie)">ALTCHA</a>',
    getAudioChallenge: "Speel die kode as klank",
    label: "Ek is nie ’n robot nie",
    loading: "Laai...",
    reload: "Kry ’n nuwe kode",
    verify: "Verifieer",
    verificationRequired: "Verifikasie is vereis!",
    verified: "Geverifieer",
    verifying: "Verifieer...",
    waitAlert: "Verifieer... wag asseblief.",
    cancel: "Kanselleer",
    close: "Maak verifikasievenster toe",
    audioError: "Die klank kon nie gespeel word nie. Kry ’n nuwe kode om weer te probeer.",
    codeImageAlt: "CAPTCHA-prentjie van die kode om in te voer",
    enterCodeFromImage: "Om te bevestig dat jy nie ’n robot is nie, voer die kode van die prentjie hieronder in."
  };
  globalThis.$altcha.i18n.set("af", i18n$o);
  const i18n$n = {
    ariaLinkLabel: "Altcha (ዋናው ድህረ ገጽ, በአዲስ ትር ይከፈታል)",
    enterCode: "ኮድ አስገባ",
    enterCodeAria: "ከምስሉ ላይ ያለውን ኮድ ያስገቡ። ኮዱን ለመስማት Space ን ይጫኑ።",
    error: "ማረጋገጫ አልተሳካም። በኋላ ላይ እንደገና ይሞክሩ።",
    expired: "ማረጋገጫው ጊዜው አልፏል። እንደገና ይሞክሩ።",
    footer: 'በ <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (ዋናው ድህረ ገጽ, በአዲስ ትር ይከፈታል)">ALTCHA</a> የተጠበቀ',
    getAudioChallenge: "የኮዱን ድምጽ አጫውት",
    label: "እኔ ሮቦት አይደለሁም",
    loading: "በመጫን ላይ...",
    reload: "አዲስ ኮድ ያግኙ",
    verify: "አረጋግጥ",
    verificationRequired: "ማረጋገጫ ያስፈልጋል!",
    verified: "ተረጋግጧል",
    verifying: "በማረጋገጥ ላይ...",
    waitAlert: "በማረጋገጥ ላይ... እባክዎ ይጠብቁ።",
    cancel: "ይቅር",
    close: "የማረጋገጫ መስኮቱን ዝጋ",
    audioError: "ድምጹን ማጫወት አልተቻለም። እንደገና ለመሞከር አዲስ ኮድ ያግኙ።",
    codeImageAlt: "የሚያስገቡት ኮድ የCAPTCHA ምስል",
    enterCodeFromImage: "ሮቦት አለመሆንዎን ለማረጋገጥ፣ ከታች ካለው ምስል ላይ ያለውን ኮድ ያስገቡ።"
  };
  globalThis.$altcha.i18n.set("am", i18n$n);
  const i18n$m = {
    ariaLinkLabel: "Altcha (tovuti rasmi, inafunguka kwenye kichupo kipya)",
    enterCode: "Weka nambari",
    enterCodeAria: "Weka nambari kutoka kwenye picha. Bonyeza Space kusikia nambari.",
    error: "Uthibitishaji umeshindwa. Jaribu tena baadaye.",
    expired: "Uthibitishaji umeisha. Jaribu tena.",
    footer: 'Imealindwa na <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (tovuti rasmi, inafunguka kwenye kichupo kipya)">ALTCHA</a>',
    getAudioChallenge: "Cheza sauti ya nambari",
    label: "Mimi sio roboti",
    loading: "Inapakia...",
    reload: "Pata nambari mpya",
    verify: "Thibitisha",
    verificationRequired: "Uthibitishaji unahitajika!",
    verified: "Imethibitishwa",
    verifying: "Inathibitisha...",
    waitAlert: "Inathibitisha... tafadhali subiri.",
    cancel: "Ghairi",
    close: "Funga dirisha la uthibitishaji",
    audioError: "Sauti haikuweza kuchezwa. Pata nambari mpya ili ujaribu tena.",
    codeImageAlt: "Picha ya CAPTCHA ya nambari ya kuweka",
    enterCodeFromImage: "Ili kuthibitisha kuwa wewe si roboti, tafadhali weka nambari kutoka kwenye picha hapa chini."
  };
  globalThis.$altcha.i18n.set("sw", i18n$m);
  const i18n$l = {
    ariaLinkLabel: "Altcha (oju opo wẹẹbu osise, ó ń ṣí ní táàbù tuntun)",
    enterCode: "Tẹ koodu sii",
    enterCodeAria: "Tẹ koodu ti o wa lori aworan sii. Tẹ Space lati gbọ koodu naa.",
    error: "Ìdájọ́kòwò kò ṣẹ́ṣe. Gbiyanju lẹẹkansi ni ọjọ́ iwájú.",
    expired: "Ìdájọ́kòwò ti pari. Gbiyanju lẹẹkansi.",
    footer: 'Ti wa ni ààbò nipasẹ <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (oju opo wẹẹbu osise, ó ń ṣí ní táàbù tuntun)">ALTCHA</a>',
    getAudioChallenge: "Ṣe ohun koodu naa",
    label: "Emi kii ṣe ẹrọ",
    loading: "Ó ń gbé sílẹ̀...",
    reload: "Gba koodu tuntun",
    verify: "Ṣàdájọ́",
    verificationRequired: "Ìdájọ́kòwò ni a nílò!",
    verified: "A ti dájọ́",
    verifying: "Ó ń ṣàdájọ́...",
    waitAlert: "Ó ń ṣàdájọ́... ẹ jọ̀ọ́ ẹ duro.",
    cancel: "Fagbọsẹ",
    close: "Pa fèrèsé ìjẹ́rìísí dé",
    audioError: "A kò lè ṣe ohun náà. Gba koodu tuntun láti gbìyànjú lẹ́ẹ̀kan sí i.",
    codeImageAlt: "Aworan CAPTCHA ti koodu ti o yẹ ki o tẹ sii",
    enterCodeFromImage: "Lati jẹrisi pe iwọ kii ṣe ẹrọ, jọwọ tẹ koodu ti o wa lori aworan isalẹ sii."
  };
  globalThis.$altcha.i18n.set("yo", i18n$l);
  const i18n$k = {
    ariaLinkLabel: "Altcha (rəsmi vebsayt, yeni tabda açılır)",
    enterCode: "Kodu daxil edin",
    enterCodeAria: "Şəkildəki kodu daxil edin. Kodu dinləmək üçün Boşluq düyməsinə basın.",
    error: "Təsdiqləmə uğursuz oldu. Daha sonra yenidən cəhd edin.",
    expired: "Təsdiqləmə vaxtı bitdi. Yenidən cəhd edin.",
    footer: 'Qorunur <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (rəsmi vebsayt, yeni tabda açılır)">ALTCHA</a> tərəfindən',
    getAudioChallenge: "Kodu səsli dinlə",
    label: "Mən robot deyiləm",
    loading: "Yüklənir...",
    reload: "Yeni kod al",
    verify: "Təsdiqlə",
    verificationRequired: "Təsdiqləmə tələb olunur!",
    verified: "Təsdiqləndi",
    verifying: "Təsdiqlənir...",
    waitAlert: "Təsdiqlənir... zəhmət olmasa gözləyin.",
    cancel: "İmtina et",
    close: "Doğrulama pəncərəsini bağla",
    audioError: "Səsi oxutmaq mümkün olmadı. Yenidən cəhd etmək üçün yeni kod alın.",
    codeImageAlt: "Daxil ediləcək kodun CAPTCHA şəkli",
    enterCodeFromImage: "Robot olmadığınızı təsdiqləmək üçün aşağıdakı şəkildəki kodu daxil edin."
  };
  globalThis.$altcha.i18n.set("az", i18n$k);
  const i18n$j = {
    ariaLinkLabel: "Altcha (պաշտոնական կայք, բացվում է նոր ներդիրում)",
    enterCode: "Մուտքագրեք կոդը",
    enterCodeAria: "Մուտքագրեք պատկերի կոդը։ Կոդը լսելու համար սեղմեք բացատ (Space)։",
    error: "Հաստատումը ձախողվեց։ Փորձեք ավելի ուշ։",
    expired: "Հաստատման ժամկետը լրացել է։ Փորձեք կրկին։",
    footer: 'Պաշտպանված է <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (պաշտոնական կայք, բացվում է նոր ներդիրում)">ALTCHA</a>-ի կողմից',
    getAudioChallenge: "Նվագարկել կոդի ձայնը",
    label: "Ես ռոբոտ չեմ",
    loading: "Բեռնվում է...",
    reload: "Ստանալ նոր կոդ",
    verify: "Հաստատել",
    verificationRequired: "Պահանջվում է հաստատում։",
    verified: "Հաստատված է",
    verifying: "Հաստատվում է...",
    waitAlert: "Հաստատվում է... խնդրում ենք սպասել։",
    cancel: "Չեղարկել",
    close: "Փակել ստուգման պատուհանը",
    audioError: "Չհաջողվեց նվագարկել ձայնը։ Ստացեք նոր կոդ՝ կրկին փորձելու համար։",
    codeImageAlt: "Մուտքագրվող կոդի CAPTCHA պատկեր",
    enterCodeFromImage: "Հաստատելու համար, որ ռոբոտ չեք, մուտքագրեք ստորև պատկերի կոդը։"
  };
  globalThis.$altcha.i18n.set("hy", i18n$j);
  const i18n$i = {
    ariaLinkLabel: "Altcha (ოფიციალური ვებსაიტი, იხსნება ახალ ჩანართში)",
    enterCode: "შეიყვანეთ კოდი",
    enterCodeAria: "შეიყვანეთ კოდი სურათიდან. კოდის მოსასმენად დააჭირეთ Space-ს.",
    error: "ვერიფიკაცია ჩაიშალა. სცადეთ მოგვიანებით.",
    expired: "ვერიფიკაციის ვადა გავიდა. სცადეთ ხელახლა.",
    footer: 'დაცულია <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (ოფიციალური ვებსაიტი, იხსნება ახალ ჩანართში)">ALTCHA</a>-ით',
    getAudioChallenge: "კოდის აუდიოს დაკვრა",
    label: "მე არ ვარ რობოტი",
    loading: "იტვირთება...",
    reload: "ახალი კოდის მიღება",
    verify: "დადასტურება",
    verificationRequired: "საჭიროა ვერიფიკაცია!",
    verified: "დადასტურებულია",
    verifying: "დადასტურება მიმდინარეობს...",
    waitAlert: "დადასტურება მიმდინარეობს... გთხოვთ, დაიცადეთ.",
    cancel: "გაუქმება",
    close: "ვერიფიკაციის ფანჯრის დახურვა",
    audioError: "აუდიოს დაკვრა ვერ მოხერხდა. ხელახლა საცდელად მიიღეთ ახალი კოდი.",
    codeImageAlt: "შესაყვანი კოდის CAPTCHA სურათი",
    enterCodeFromImage: "იმის დასადასტურებლად, რომ რობოტი არ ხართ, შეიყვანეთ კოდი ქვემოთ მოცემული სურათიდან."
  };
  globalThis.$altcha.i18n.set("ka", i18n$i);
  const i18n$h = {
    ariaLinkLabel: "Altcha (অফিসিয়াল ওয়েবসাইট, নতুন ট্যাবে খোলে)",
    enterCode: "কোড লিখুন",
    enterCodeAria: "চিত্র থেকে কোডটি লিখুন। কোডটি শুনতে স্পেস বাটন টিপুন।",
    error: "যাচাইকরণ ব্যর্থ হয়েছে। পরে আবার চেষ্টা করুন।",
    expired: "যাচাইকরণ সময়সীমা শেষ হয়েছে। আবার চেষ্টা করুন।",
    footer: 'দ্বারা সুরক্ষিত <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (অফিসিয়াল ওয়েবসাইট, নতুন ট্যাবে খোলে)">ALTCHA</a>',
    getAudioChallenge: "কোডের অডিও চালান",
    label: "আমি রোবট নই",
    loading: "লোড হচ্ছে...",
    reload: "নতুন কোড পান",
    verify: "যাচাই করুন",
    verificationRequired: "যাচাই প্রয়োজন!",
    verified: "যাচাই করা হয়েছে",
    verifying: "যাচাই করা হচ্ছে...",
    waitAlert: "যাচাই করা হচ্ছে... দয়া করে অপেক্ষা করুন।",
    cancel: "বাতিল করুন",
    close: "যাচাইকরণ উইন্ডো বন্ধ করুন",
    audioError: "অডিও চালানো যায়নি। আবার চেষ্টা করতে নতুন কোড পান।",
    codeImageAlt: "লিখতে হবে এমন কোডের CAPTCHA চিত্র",
    enterCodeFromImage: "আপনি রোবট নন তা নিশ্চিত করতে, নীচের চিত্র থেকে কোডটি লিখুন।"
  };
  globalThis.$altcha.i18n.set("bn", i18n$h);
  const i18n$g = {
    ariaLinkLabel: "Altcha (אתר רשמי, נפתח בכרטיסייה חדשה)",
    enterCode: "הזן קוד",
    enterCodeAria: "הזן את הקוד מהתמונה. לחץ על רווח כדי לשמוע את הקוד.",
    error: "האימות נכשל. נסה שוב מאוחר יותר.",
    expired: "תוקף האימות פג. נסה שוב.",
    footer: 'מוגן על ידי <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (אתר רשמי, נפתח בכרטיסייה חדשה)">ALTCHA</a>',
    getAudioChallenge: "השמעת הקוד",
    label: "אני לא רובוט",
    loading: "טוען...",
    reload: "קבלת קוד חדש",
    verify: "אמת",
    verificationRequired: "נדרש אימות!",
    verified: "אומת",
    verifying: "מאמת...",
    waitAlert: "מבצע אימות... אנא המתן.",
    cancel: "ביטול",
    close: "סגירת חלון האימות",
    audioError: "לא ניתן היה להשמיע את השמע. קבלו קוד חדש כדי לנסות שוב.",
    codeImageAlt: "תמונת CAPTCHA של הקוד להזנה",
    enterCodeFromImage: "כדי לאשר שאינך רובוט, הזן את הקוד מהתמונה למטה."
  };
  globalThis.$altcha.i18n.set("he", i18n$g);
  const i18n$f = {
    ariaLinkLabel: "Altcha (आधिकारिक वेबसाइट, नए टैब में खुलती है)",
    enterCode: "कोड दर्ज करेंं",
    enterCodeAria: "छवि से कोड दर्ज करें। कोड सुनने के लिए स्पेस दबाएं।",
    error: "सत्यापन विफल। कृपया बाद में फिर से प्रयास करें।",
    expired: "सत्यापन समाप्त हो गया है। कृपया पुनः प्रयास करें।",
    footer: 'द्वारा संरक्षित <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (आधिकारिक वेबसाइट, नए टैब में खुलती है)">ALTCHA</a>',
    getAudioChallenge: "कोड का ऑडियो चलाएं",
    label: "मैं रोबोट नहीं हूँ",
    loading: "लोड हो रहा है...",
    reload: "नया कोड प्राप्त करें",
    verify: "सत्यापित करें",
    verificationRequired: "सत्यापन आवश्यक है!",
    verified: "सत्यापित",
    verifying: "सत्यापित कर रहे हैं...",
    waitAlert: "सत्यापित किया जा रहा है... कृपया प्रतीक्षा करें।",
    cancel: "रद्द करें",
    close: "सत्यापन विंडो बंद करें",
    audioError: "ऑडियो नहीं चलाया जा सका। फिर से प्रयास करने के लिए नया कोड प्राप्त करें।",
    codeImageAlt: "दर्ज किए जाने वाले कोड की CAPTCHA छवि",
    enterCodeFromImage: "यह पुष्टि करने के लिए कि आप रोबोट नहीं हैं, नीचे दी गई छवि से कोड दर्ज करें।"
  };
  globalThis.$altcha.i18n.set("hi", i18n$f);
  const i18n$e = {
    ariaLinkLabel: "Altcha (situs web resmi, terbuka di tab baru)",
    enterCode: "Masukkan kode",
    enterCodeAria: "Masukkan kode dari gambar. Tekan Spasi untuk mendengarkan kode.",
    error: "Verifikasi gagal. Coba lagi nanti.",
    expired: "Verifikasi telah kedaluwarsa. Coba lagi.",
    footer: 'Dilindungi oleh <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (situs web resmi, terbuka di tab baru)">ALTCHA</a>',
    getAudioChallenge: "Putar audio kode",
    label: "Saya bukan robot",
    loading: "Memuat...",
    reload: "Dapatkan kode baru",
    verify: "Verifikasi",
    verificationRequired: "Verifikasi diperlukan!",
    verified: "Terverifikasi",
    verifying: "Memverifikasi...",
    waitAlert: "Memverifikasi... harap tunggu.",
    cancel: "Batal",
    close: "Tutup jendela verifikasi",
    audioError: "Audio tidak dapat diputar. Dapatkan kode baru untuk mencoba lagi.",
    codeImageAlt: "Gambar CAPTCHA berisi kode yang harus dimasukkan",
    enterCodeFromImage: "Untuk memastikan Anda bukan robot, masukkan kode dari gambar di bawah ini."
  };
  globalThis.$altcha.i18n.set("id", i18n$e);
  const i18n$d = {
    ariaLinkLabel: "Altcha (公式ウェブサイト、新しいタブで開きます)",
    enterCode: "コードを入力",
    enterCodeAria: "画像のコードを入力してください。スペースキーを押すとコードを音声で再生します。",
    error: "認証に失敗しました。後でもう一度試してください。",
    expired: "認証が期限切れです。再試行してください。",
    footer: '保護されています <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (公式ウェブサイト、新しいタブで開きます)">ALTCHA</a>',
    getAudioChallenge: "コードの音声を再生",
    label: "私はロボットではありません",
    loading: "読み込み中...",
    reload: "新しいコードを表示",
    verify: "確認",
    verificationRequired: "認証が必要です！",
    verified: "確認済み",
    verifying: "確認中...",
    waitAlert: "確認中...少々お待ちください。",
    cancel: "キャンセル",
    close: "認証ウィンドウを閉じる",
    audioError: "音声を再生できませんでした。新しいコードを表示して、もう一度お試しください。",
    codeImageAlt: "入力するコードのCAPTCHA画像",
    enterCodeFromImage: "ロボットではないことを確認するため、下の画像のコードを入力してください。"
  };
  globalThis.$altcha.i18n.set("ja", i18n$d);
  const i18n$c = {
    ariaLinkLabel: "Altcha (공식 웹사이트, 새 탭에서 열림)",
    enterCode: "코드 입력",
    enterCodeAria: "이미지의 코드를 입력하세요. 스페이스 바를 누르면 코드를 들을 수 있습니다.",
    error: "인증 실패. 나중에 다시 시도해주세요.",
    expired: "인증이 만료되었습니다. 다시 시도해주세요.",
    footer: 'ALTCHA에서 보호됨 <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (공식 웹사이트, 새 탭에서 열림)">ALTCHA</a>',
    getAudioChallenge: "코드 오디오 재생",
    label: "저는 로봇이 아닙니다",
    loading: "로딩 중...",
    reload: "새 코드 받기",
    verify: "확인",
    verificationRequired: "인증이 필요합니다!",
    verified: "확인됨",
    verifying: "확인 중...",
    waitAlert: "확인 중... 잠시만 기다려주세요.",
    cancel: "취소",
    close: "인증 창 닫기",
    audioError: "오디오를 재생할 수 없습니다. 새 코드를 받아 다시 시도하세요.",
    codeImageAlt: "입력할 코드의 CAPTCHA 이미지",
    enterCodeFromImage: "로봇이 아님을 확인하려면 아래 이미지의 코드를 입력하세요."
  };
  globalThis.$altcha.i18n.set("ko", i18n$c);
  const i18n$b = {
    ariaLinkLabel: "Altcha (ресми веб-сайт, жаңа қойындыда ашылады)",
    enterCode: "Кодты енгізіңіз",
    enterCodeAria: "Суреттегі кодты енгізіңіз. Кодты тыңдау үшін Бос орынды басыңыз.",
    error: "Тексеру сәтсіз аяқталды. Кейінірек қайталаңыз.",
    expired: "Тексеру мерзімі аяқталды. Қайталаңыз.",
    footer: '<a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (ресми веб-сайт, жаңа қойындыда ашылады)">ALTCHA</a> қорғайды',
    getAudioChallenge: "Кодты аудио түрінде ойнату",
    label: "Мен робот емеспін",
    loading: "Жүктелуде...",
    reload: "Жаңа код алу",
    verify: "Тексеру",
    verificationRequired: "Тексеру талап етіледі!",
    verified: "Тексерілді",
    verifying: "Тексеруде...",
    waitAlert: "Тексерілуде... күте тұрыңыз.",
    cancel: "Болдыру",
    close: "Тексеру терезесін жабу",
    audioError: "Аудионы ойнату мүмкін болмады. Қайталап көру үшін жаңа код алыңыз.",
    codeImageAlt: "Енгізілетін кодтың CAPTCHA суреті",
    enterCodeFromImage: "Робот емес екеніңізді растау үшін төмендегі суреттегі кодты енгізіңіз."
  };
  globalThis.$altcha.i18n.set("kk", i18n$b);
  const i18n$a = {
    ariaLinkLabel: "Altcha (अधिकृत संकेतस्थळ, नवीन टॅबमध्ये उघडते)",
    enterCode: "कोड टाकाा",
    enterCodeAria: "प्रतिमेतील कोड टाका. कोड ऐकण्यासाठी स्पेस दाबा.",
    error: "पुष्टीकरण अयशस्वी झाले. कृपया नंतर पुन्हा प्रयत्न करा.",
    expired: "पुष्टीकरण कालबाह्य झाले आहे. कृपया पुन्हा प्रयत्न करा.",
    footer: 'द्वारे संरक्षित <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (अधिकृत संकेतस्थळ, नवीन टॅबमध्ये उघडते)">ALTCHA</a>',
    getAudioChallenge: "कोडचा ऑडिओ प्ले करा",
    label: "मी रोबोट नाही",
    loading: "लोड होत आहे...",
    reload: "नवीन कोड मिळवा",
    verify: "पुष्टीकरण करा",
    verificationRequired: "पडताळणी आवश्यक आहे!",
    verified: "पुष्टीकरण झाले",
    verifying: "पुष्टीकरण करत आहे...",
    waitAlert: "पुष्टीकरण करत आहे... कृपया थोडा वेळ थांबा.",
    cancel: "रद्द करा",
    close: "पडताळणी विंडो बंद करा",
    audioError: "ऑडिओ प्ले करता आला नाही. पुन्हा प्रयत्न करण्यासाठी नवीन कोड मिळवा.",
    codeImageAlt: "टाकायच्या कोडची CAPTCHA प्रतिमा",
    enterCodeFromImage: "तुम्ही रोबोट नाही याची पुष्टी करण्यासाठी, कृपया खालील प्रतिमेतील कोड प्रविष्ट करा."
  };
  globalThis.$altcha.i18n.set("mr", i18n$a);
  const i18n$9 = {
    ariaLinkLabel: "Altcha (அதிகாரப்பூர்வ வலைத்தளம், புதிய தாவலில் திறக்கும்)",
    enterCode: "குறியீட்டை உள்ளிடவும்",
    enterCodeAria: "படத்தில் உள்ள குறியீட்டை உள்ளிடவும். குறியீட்டைக் கேட்க Space ஐ அழுத்தவும்.",
    error: "சரிபார்ப்பு தோல்வி. பிறகு மீண்டும் முயற்சிக்கவும்.",
    expired: "சரிபார்ப்பு காலாவதியானது. மீண்டும் முயற்சிக்கவும்.",
    footer: 'மூலமாக பாதுகாக்கப்பட்டவை <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (அதிகாரப்பூர்வ வலைத்தளம், புதிய தாவலில் திறக்கும்)">ALTCHA</a>',
    getAudioChallenge: "குறியீட்டின் ஒலியை இயக்கவும்",
    label: "நான் ரோபோடான அல்ல",
    loading: "செயலாக்கம்...",
    reload: "புதிய குறியீட்டைப் பெறவும்",
    verify: "சரிபார்க்கவும்",
    verificationRequired: "சரிபார்ப்பு தேவை!",
    verified: "சரிபார்க்கப்பட்டது",
    verifying: "சரிபார்க்கப்படுகிறது...",
    waitAlert: "சரிபார்க்கப்படுகிறது... தயவுசெய்து காத்திருக்கவும்.",
    cancel: "ரத்துசெய்",
    close: "சரிபார்ப்பு சாளரத்தை மூடவும்",
    audioError: "ஒலியை இயக்க முடியவில்லை. மீண்டும் முயற்சிக்க புதிய குறியீட்டைப் பெறவும்.",
    codeImageAlt: "உள்ளிட வேண்டிய குறியீட்டின் CAPTCHA படம்",
    enterCodeFromImage: "நீங்கள் ரோபோ அல்ல என்பதை உறுதிப்படுத்த, கீழே உள்ள படத்திலிருந்து குறியீட்டை உள்ளிடவும்."
  };
  globalThis.$altcha.i18n.set("ta", i18n$9);
  const i18n$8 = {
    ariaLinkLabel: "Altcha (అధికారిక వెబ్‌సైట్, కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది)",
    enterCode: "కోడ్‌ని నమోదు చేయండి",
    enterCodeAria: "చిత్రంలో ఉన్న కోడ్‌ను నమోదు చేయండి. కోడ్ వినడానికి స్పేస్‌ను నొక్కండి.",
    error: "చెకింగ్ విఫలమైంది. దయచేసి మరల ప్రయత్నించండి.",
    expired: "చెకింగ్ కాలం ముగిసింది. దయచేసి మరల ప్రయత్నించండి.",
    footer: 'ఈ సైట్ రక్షించబడింది <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (అధికారిక వెబ్‌సైట్, కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది)">ALTCHA</a>',
    getAudioChallenge: "కోడ్ ఆడియోను ప్లే చేయండి",
    label: "నేను రోబోట్ కాదు",
    loading: "లోడ్ అవుతోంది...",
    reload: "కొత్త కోడ్ పొందండి",
    verify: "ధ్రువీకరించు",
    verificationRequired: "ధృవీకరణ అవసరం!",
    verified: "ధ్రువీకరించబడింది",
    verifying: "ధ్రువీకరణ జరుగుతుంది...",
    waitAlert: "ధ్రువీకరణ జరుగుతుంది... దయచేసి వేచి ఉండండి.",
    cancel: "రద్దు చేయండి",
    close: "ధృవీకరణ విండోను మూసివేయండి",
    audioError: "ఆడియోను ప్లే చేయడం సాధ్యపడలేదు. మళ్లీ ప్రయత్నించడానికి కొత్త కోడ్ పొందండి.",
    codeImageAlt: "నమోదు చేయవలసిన కోడ్ యొక్క CAPTCHA చిత్రం",
    enterCodeFromImage: "మీరు రోబోట్ కాదని నిర్ధారించడానికి, దయచేసి క్రింది చిత్రంలో ఉన్న కోడ్‌ను నమోదు చేయండి."
  };
  globalThis.$altcha.i18n.set("te", i18n$8);
  const i18n$7 = {
    ariaLinkLabel: "Altcha (เว็บไซต์ทางการ เปิดในแท็บใหม่)",
    enterCode: "ป้อนรหัส",
    enterCodeAria: "ป้อนรหัสจากรูปภาพ กด Space เพื่อฟังรหัส",
    error: "การตรวจสอบล้มเหลว กรุณาลองอีกครั้งภายหลัง",
    expired: "การตรวจสอบหมดอายุ กรุณาลองใหม่",
    footer: 'ป้องกันโดย <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (เว็บไซต์ทางการ เปิดในแท็บใหม่)">ALTCHA</a>',
    getAudioChallenge: "เล่นเสียงรหัส",
    label: "ฉันไม่ใช่บอท",
    loading: "กำลังโหลด...",
    reload: "รับรหัสใหม่",
    verify: "ตรวจสอบ",
    verificationRequired: "จำเป็นต้องตรวจสอบ!",
    verified: "ตรวจสอบแล้ว",
    verifying: "กำลังตรวจสอบ...",
    waitAlert: "กำลังตรวจสอบ... กรุณารอ",
    cancel: "ยกเลิก",
    close: "ปิดหน้าต่างการยืนยัน",
    audioError: "ไม่สามารถเล่นเสียงได้ รับรหัสใหม่เพื่อลองอีกครั้ง",
    codeImageAlt: "รูปภาพ CAPTCHA ของรหัสที่ต้องป้อน",
    enterCodeFromImage: "เพื่อยืนยันว่าคุณไม่ใช่บอท โปรดป้อนรหัสจากรูปภาพด้านล่าง"
  };
  globalThis.$altcha.i18n.set("th", i18n$7);
  const i18n$6 = {
    ariaLinkLabel: "Altcha (سرکاری ویب سائٹ، نئے ٹیب میں کھلتی ہے)",
    enterCode: "کوڈ درج کریں",
    enterCodeAria: "تصویر سے کوڈ درج کریں۔ کوڈ سننے کے لیے اسپیس دبائیں۔",
    error: "توثیق ناکام ہو گئی۔ براہ کرم بعد میں دوبارہ کوشش کریں۔",
    expired: "توثیق کی مدت ختم ہو گئی ہے۔ براہ کرم دوبارہ کوشش کریں۔",
    footer: 'کے ذریعے محفوظ <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (سرکاری ویب سائٹ، نئے ٹیب میں کھلتی ہے)">ALTCHA</a>',
    getAudioChallenge: "کوڈ کی آڈیو چلائیں",
    label: "میں روبوٹ نہیں ہوں",
    loading: "لوڈ ہو رہا ہے...",
    reload: "نیا کوڈ حاصل کریں",
    verify: "توثیق کریں",
    verificationRequired: "تصدیق ضروری ہے!",
    verified: "توثیق شدہ",
    verifying: "توثیق ہو رہی ہے...",
    waitAlert: "توثیق ہو رہی ہے... براہ کرم انتظار کریں۔",
    cancel: "منسوخ کریں",
    close: "تصدیقی ونڈو بند کریں",
    audioError: "آڈیو نہیں چلائی جا سکی۔ دوبارہ کوشش کرنے کے لیے نیا کوڈ حاصل کریں۔",
    codeImageAlt: "درج کیے جانے والے کوڈ کی CAPTCHA تصویر",
    enterCodeFromImage: "یہ تصدیق کرنے کے لیے کہ آپ روبوٹ نہیں ہیں، براہ کرم نیچے دی گئی تصویر سے کوڈ درج کریں۔"
  };
  globalThis.$altcha.i18n.set("ur", i18n$6);
  const i18n$5 = {
    ariaLinkLabel: "Altcha (rasmiy veb-sayt, yangi varaqda ochiladi)",
    enterCode: "Kodni kiriting",
    enterCodeAria: "Rasmdagi kodni kiriting. Kodni eshitish uchun Boʻsh joy tugmasini bosing.",
    error: "Tekshiruv muvaffaqiyatsiz tugadi. Keyinroq qayta urinib koʻring.",
    expired: "Tekshiruv muddati tugadi. Qayta urinib koʻring.",
    footer: '<a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (rasmiy veb-sayt, yangi varaqda ochiladi)">ALTCHA</a> tomonidan himoyalangan',
    getAudioChallenge: "Kodni audio shaklda tinglash",
    label: "Men robot emasman",
    loading: "Yuklanmoqda...",
    reload: "Yangi kod olish",
    verify: "Tekshirish",
    verificationRequired: "Tekshiruv talab qilinadi!",
    verified: "Tekshirildi",
    verifying: "Tekshirilmoqda...",
    waitAlert: "Tekshirilmoqda... iltimos kuting.",
    cancel: "Bekor qilish",
    close: "Tekshiruv oynasini yopish",
    audioError: "Audioni ijro etib boʻlmadi. Qayta urinish uchun yangi kod oling.",
    codeImageAlt: "Kiritiladigan kodning CAPTCHA rasmi",
    enterCodeFromImage: "Robot emasligingizni tasdiqlash uchun quyidagi rasmda koʻrsatilgan kodni kiriting."
  };
  globalThis.$altcha.i18n.set("uz", i18n$5);
  const i18n$4 = {
    ariaLinkLabel: "Altcha (resmi web sahypa, täze goýmada açylýar)",
    enterCode: "Kody giriziň",
    enterCodeAria: "Suratdaky kody giriziň. Kody diňlemek üçin Space basyň.",
    error: "Barlamak şowsuz boldy. Has soňrak synanyşyň.",
    expired: "Barlamanyň möhleti gutardy. Gaýtadan synanyşyň.",
    footer: 'Goralan <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (resmi web sahypa, täze goýmada açylýar)">ALTCHA</a> tarapyndan',
    getAudioChallenge: "Kody sesli diňle",
    label: "Men robot däl",
    loading: "Ýüklenýär...",
    reload: "Täze kod al",
    verify: "Barla",
    verificationRequired: "Barlamak zerurdyr!",
    verified: "Barlandy",
    verifying: "Barlanýar...",
    waitAlert: "Barlanýar... garaşyň.",
    cancel: "Ýapmak",
    close: "Barlag penjiresini ýap",
    audioError: "Ses oýnadylyp bilmedi. Täzeden synanyşmak üçin täze kod alyň.",
    codeImageAlt: "Girizilmeli kodyň CAPTCHA suraty",
    enterCodeFromImage: "Robot däldigiňizi tassyklamak üçin aşakdaky suratdaky kody giriziň."
  };
  globalThis.$altcha.i18n.set("tk", i18n$4);
  const i18n$3 = {
    ariaLinkLabel: "Altcha (trang web chính thức, mở trong tab mới)",
    enterCode: "Nhập mã",
    enterCodeAria: "Nhập mã từ hình ảnh. Nhấn Phím cách để nghe mã.",
    error: "Xác minh thất bại. Vui lòng thử lại sau.",
    expired: "Xác minh đã hết hạn. Vui lòng thử lại.",
    footer: 'Được bảo vệ bởi <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (trang web chính thức, mở trong tab mới)">ALTCHA</a>',
    getAudioChallenge: "Phát âm thanh mã",
    label: "Tôi không phải là robot",
    loading: "Đang tải...",
    reload: "Lấy mã mới",
    verify: "Xác minh",
    verificationRequired: "Yêu cầu xác minh!",
    verified: "Đã xác minh",
    verifying: "Đang xác minh...",
    waitAlert: "Đang xác minh... vui lòng chờ.",
    cancel: "Hủy bỏ",
    close: "Đóng cửa sổ xác minh",
    audioError: "Không thể phát âm thanh. Hãy lấy mã mới để thử lại.",
    codeImageAlt: "Hình ảnh CAPTCHA chứa mã cần nhập",
    enterCodeFromImage: "Để xác nhận bạn không phải là robot, vui lòng nhập mã từ hình ảnh bên dưới."
  };
  globalThis.$altcha.i18n.set("vi", i18n$3);
  const i18n$2 = {
    ariaLinkLabel: "Altcha (官方网站，在新标签页中打开)",
    enterCode: "输入代码",
    enterCodeAria: "请输入图片中的验证码。按空格键收听验证码。",
    error: "验证失败。稍后再试。",
    expired: "验证已过期。请重试。",
    footer: '由 <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (官方网站，在新标签页中打开)">ALTCHA</a> 保护',
    getAudioChallenge: "播放验证码音频",
    label: "我不是机器人",
    loading: "加载中...",
    reload: "获取新验证码",
    verify: "验证",
    verificationRequired: "需要验证！",
    verified: "已验证",
    verifying: "正在验证...",
    waitAlert: "正在验证... 请稍等。",
    cancel: "取消",
    close: "关闭验证窗口",
    audioError: "无法播放音频。请获取新验证码后重试。",
    codeImageAlt: "包含待输入验证码的 CAPTCHA 图片",
    enterCodeFromImage: "为确认您不是机器人，请输入下图中显示的验证码。"
  };
  globalThis.$altcha.i18n.set("zh-cn", i18n$2);
  const i18n$1 = {
    ariaLinkLabel: "Altcha (官方網站，在新分頁中開啟)",
    cancel: "取消",
    close: "關閉驗證視窗",
    audioError: "無法播放音訊。請取得新代碼後再試。",
    codeImageAlt: "包含要輸入代碼嘅 CAPTCHA 圖片",
    enterCode: "輸入代碼",
    enterCodeAria: "輸入圖片入面嘅代碼。按空格鍵收聽代碼。",
    enterCodeFromImage: "為確認你唔係機械人，請輸入下面圖片入面嘅代碼。",
    error: "驗證失敗。請稍後再試。",
    expired: "驗證已過期。請再試一次。",
    footer: '由 <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (官方網站，在新分頁中開啟)">ALTCHA</a> 提供保護',
    getAudioChallenge: "播放代碼音訊",
    label: "我唔係機械人",
    loading: "載入中...",
    reload: "取得新代碼",
    verify: "驗證",
    verificationRequired: "需要驗證！",
    verified: "已驗證",
    verifying: "驗證中...",
    waitAlert: "驗證中... 請稍候。"
  };
  globalThis.$altcha.i18n.set("zh-hk", i18n$1);
  const i18n = {
    ariaLinkLabel: "Altcha (官方網站，在新分頁中開啟)",
    enterCode: "輸入代碼",
    enterCodeAria: "請輸入圖片中的驗證碼。按空格鍵收聽驗證碼。",
    error: "驗證失敗。稍後再試。",
    expired: "驗證已過期。請重試。",
    footer: '由 <a href="https://altcha.org/" target="_blank" rel="noopener" aria-label="Altcha (官方網站，在新分頁中開啟)">ALTCHA</a> 保護',
    getAudioChallenge: "播放驗證碼音訊",
    label: "我不是機器人",
    loading: "載入中...",
    reload: "取得新驗證碼",
    verify: "驗證",
    verificationRequired: "需要驗證！",
    verified: "已驗證",
    verifying: "正在驗證...",
    waitAlert: "正在驗證... 請稍等。",
    cancel: "取消",
    close: "關閉驗證視窗",
    audioError: "無法播放音訊。請取得新驗證碼後再試一次。",
    codeImageAlt: "包含待輸入驗證碼的 CAPTCHA 圖片",
    enterCodeFromImage: "為確認您不是機器人，請輸入下方圖片中的驗證碼。"
  };
  globalThis.$altcha.i18n.set("zh-tw", i18n);
}));
