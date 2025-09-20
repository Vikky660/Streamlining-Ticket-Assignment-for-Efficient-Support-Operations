/*! RESOURCE: /scripts/now_ux_metrics.js */
var GlideUXMetrics = (function () {
	function setMetaData(eventName, data) {
		var data = data || {};
		if (eventName == 'USER_NAVIGATE'  || eventName == 'EXPERIENCE_START') {
			var meta = data.meta || {};
			meta.url =  meta.url || (meta.pageTitle ? meta.url : window.location.pathname + window.location.search);
meta.pageTitle = meta.pageTitle || (window.document.title || '').split(/\s\|\s/)[0];
			meta.selectedContent = meta.selectedContent || {};
			if (!meta.selectedContent.isSeismicApp)
				meta.selectedContent.isSeismicApp = false;
		}
		return data;
	}
	function track(eventName, data, config) {
		if (!eventName) return;
		var payload = {
			"eventName": eventName, "data": setMetaData(eventName, data), "config": config
		}
		window.top.dispatchEvent(new CustomEvent('GLIDE_UX_METRICS', {detail: payload}));
	}
	function trackPerformance(key, metrics) {
		if (!isPerformanceMonitoringEnabled()) return;
		if (!key || !metrics) return;
		metrics = metrics instanceof Array? metrics: [metrics];
		var payload = {
			eventName: '$PERF-DATA',
			data: {key, metrics},
			config: {level: 5, type: 'usage'}
		};
		window.top.dispatchEvent(new CustomEvent('GLIDE_UX_METRICS', {detail: payload}));
	}
	function isPerformanceMonitoringEnabled() {
		var isGlobalPerfEnabled = !!('true' === 'true');
		var isUi16PerfEnabled = !!('true' === 'true');
		return isGlobalPerfEnabled && isUi16PerfEnabled;
	}
	return {
		track: track,
		trackPerformance: trackPerformance
	};
})();
;
/*! RESOURCE: /scripts/now_ux_metrics_initializer.js */
(function() {
	var isInitialized = false;
	if (window.self === window.top) {
		if (isInitialized)
			return;
		function init() {
			if (window.nowUiClassic && window.NOW.UXMetrics && window.NOW.UXMetrics.config) {
				window.nowUiClassic.ux_metrics_runtime.init(window.NOW.UXMetrics.config);
				var consentDialog = document.getElementById('user_consent_dialog');
				if (consentDialog)
					consentDialog.classList.remove("hidden");
				isInitialized = true;
			}
		}
		function scriptLoader(url) {
			var doc = window.document;
			var element = doc.createElement("script");
element.type = "text/javascript";
			element.setAttribute("src", url);
			doc.head.appendChild(element);
		}
scriptLoader("/scripts/js_includes_ux_metrics.js?sysparm_substitute=false&v=07-27-2025_1301&lp=Tue_Sep_16_10_51_47_PDT_2025");
		if (window.addLateLoadEvent) {
			addLateLoadEvent(init);
		} else if (window.g_load_functions) {
			window.g_load_functions.push(init);
		} else {
			window.addEventListener("load", init)
		}
	}
})();
;
;
/*! RESOURCE: /scripts/js_includes_now_ux_metrics.js */
