/**
 * RFV -- AOS animate config.
 *
 * @author RFVenom Design SIAT Dev (Ryan Fitra -- RFV --)
 *
 * @version 1.0 -- 17 Mei 2019
 *
 * @requires aos.js
 *
 */
!function(e){"use strict";e.RFVCore.components.RFVanimateAOS={_baseConfig:{useClassNames:!0,initClassName:!1,animatedClassName:"animated"},_pageCollection:e(),init:function(){this.initAOSanimate()},initAOSanimate:function(){window.Cypress||AOS.init({disable:!1,disableMutationObserver:!1,debounceDelay:50,throttleDelay:99,offset:120,delay:0,duration:1e3,easing:"ease",once:!1,mirror:!1,anchorPlacement:"top-bottom"})}}}(jQuery);
