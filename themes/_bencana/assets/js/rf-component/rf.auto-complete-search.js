/**
 * Auto-complete wrapper.
 *
 * @author RFVenom Design SIAT Dev (Ryan Fitra -- RFV --)
 *
 * @version 1.0 -- 17 Mei 2019
 *
 * @requires jQuery-ui: menu.js, autocomplete.js -- rf.mScrollbar.js
 */
;(function ($) {
    'use strict';

    $.widget('rfv.localcatcomplete', $.ui.autocomplete, {
        _create: function () {
            this._super();
            this.widget().menu('option', 'items', '> :not(.ui-autocomplete-category)');
        },
        _renderItem: function (ul, item) {
            var category = item.category ? '<span class="rf-search__category">' + item.category + '</span>' : '',
                //innerText = category + '<img src="'+ window.location.protocol + '//' + window.location.host + '/' + window.location.pathname.split('/')[1] + '/' + item.img +'" class="w-auto"><span class="rf-search__label">' + item.label + '</span>';
                innerText = category + '<div class="media">' +
                    '<img src="'+ window.location.protocol + '//' + window.location.host + '/' + window.location.pathname.split('/')[1] + '/' + item.img +'" class="rf-search__img mr-3" alt="">' +
                    '<div class="media-body">' +
                    '<h5 class="mt-0">'+ item.title +'</h5>' +
                    item.label +
                    '</div>' +
                    '</div>';

            if (item.url) {
                return $('<li><a href="' + window.location.protocol + '//' + window.location.host + '/' + window.location.pathname.split('/')[1] + '/' + item.url + '">' + innerText + '</a></li>')
                    .appendTo(ul);
            } else {
                return $('<li>' + item.label + '</li>')
                    .appendTo(ul);
            }
        }
    });

    $.RFVCore.components.RFVSearchAutocomplete = {
        /**
         *
         *
         * @var Object _baseConfig
         */
        _baseConfig: {
            minLength: 2
        },

        /**
         *
         *
         * @var jQuery pageCollection
         */
        pageCollection: $(),

        /**
         * Initialization of Autocomplete wrapper.
         *
         * @param String selector (optional)
         * @param Object config (optional)
         *
         * @return jQuery pageCollection - collection of initialized items.
         */

        init: function (selector, config) {

            this.collection = selector && $(selector).length ? $(selector) : $();
            if (!$(selector).length) return;

            this.config = config && $.isPlainObject(config) ?
                $.extend({}, this._baseConfig, config) : this._baseConfig;

            this.config.itemSelector = selector;

            this.initAutocomplete();

            return this.pageCollection;

        },

        initAutocomplete: function () {
            //Variables
            var $self = this,
                config = $self.config,
                collection = $self.pageCollection;

            //Actions
            this.collection.each(function (i, el) {

                var $this = $(el), timer = null,
                    dataUrl = $this.data('json-search'),
                    dataAppendTo = $this.data('append-to')? $this.data('append-to'): $this.parent(),
                    dataMscrollclass = $this.data('mscroll-class')?$this.data('mscroll-class'):null,
                    dataMscrollID = $this.data('mscroll-id')?$this.data('mscroll-id'):null,
                    dataMscroll = dataMscrollclass? '.'+dataMscrollclass:'#'+dataMscrollID;

                $this.on('keyup paste',function(){

                    clearTimeout(timer); // reset timeout

                    timer = setTimeout(function () {

                        $.getJSON(dataUrl, function (data) {
                            $this.localcatcomplete({
                                appendTo: dataAppendTo,
                                delay: 0,
                                source: data,
                                select: function (event, ui) {
                                    window.location = window.location.protocol + '//' + window.location.host + '/' + window.location.pathname.split('/')[1] + '/' + ui.item.url;
                                }
                            });
                        }).done(function() {

                            //if scroll active
                            if ($this.data('mscroll') == true)
                            {
                                $.RFVCore.components.RFVmScrollBar.init($(dataMscroll));
                            }
                        });

                    }, 500);
                });

                //Actions
                collection = collection.add($this);
            });
        }

    };

})(jQuery);