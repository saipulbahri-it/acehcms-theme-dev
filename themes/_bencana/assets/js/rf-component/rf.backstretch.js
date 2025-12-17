/**
 * Backstretch Background Carousel wrapper.
 *
 * @author RFVenom Design SIAT Dev (Ryan Fitra -- RFV --)
 *
 * @version 1.0 -- 15 Juni 2019
 *
 * @requires backstretch.js
 *
 */
;
!function(t){"use strict";t.RFVCore.components.RFVBackstretchCarousel={_baseConfig:{},pageCollection:t(),init:function(a,e){if(this.collection=a&&t(a).length?t(a):t(),t(a).length)return this.config=e&&t.isPlainObject(e)?t.extend({},this._baseConfig,e):this._baseConfig,this.config.itemSelector=a,this.initBackstretchCarousel(),this.pageCollection},initBackstretchCarousel:function(){this.config;var a=this.pageCollection;this.collection.each(function(e,i){var n,o,s=t(i),l=(s.attr("id"),s.data("overlay")?s.data("overlay"):"gradient-overlay-half-dark-v3"),c=s.data("new-overlay"),h=s.data("fade"),r=s.data("speed"),g=JSON.parse(i.getAttribute("data-img-paths")),d=g?g[0]:0,f=[];if(s.addClass(l),g&&d.imgName&&d.imgPath&&d.imgName.length>0){for(e=0;e<d.imgName.length;e++)n=d.imgPath.length>1?d.imgPath[e]:d.imgPath[0],o=d.imgName[e],f.push(n+"/"+o);s.removeClass(l).addClass(c),s.backstretch(f,{duration:r||3e3,fade:h||500})}a=a.add(s)})}}}(jQuery);
