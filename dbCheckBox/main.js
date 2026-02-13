/* dbCheckBox - script */
(function (w) {

    let db_mod_checkbox = function () {

        let thisMod = new Object();

        let _config = {
            version: '1.01.01',
        }

        let _data = {
            observer: null
        }

        function customizeElement (element) {
            // define variable
            let customizedCtx = `
                <div class="dbCheckBox">
                    <div class="indicator">
                        <div class="filler"></div>
                    </div>
                    {checkboxElement}
                </div>
            `;
            let checkBoxCtx = '';
            let tempCarrier = document.createElement('div');
            let checkBoxPack = null;

            // check if element is input DOM element
            if (element.nodeName.toUpperCase() !== 'INPUT') return;
            // clone checkbox element content
            checkBoxCtx = element.outerHTML;
            // prepare customized content
            customizedCtx = customizedCtx.replace('{checkboxElement}', checkBoxCtx);
            // use temporary element to transfer replace checkbox element package
            tempCarrier.innerHTML = customizedCtx;
            checkBoxPack = tempCarrier.firstElementChild;
            // add customized flag to replaced checkbox input element
            checkBoxPack.querySelector('input').setAttribute('data-customized', 'true');
            // replace checkbox element content with cloned content
            element.replaceWith(checkBoxPack);
        }

        function chkMutations (node) {
            // define checkboxes variable
            let checkboxes = null;
            // clear non-element node
            if (node.nodeType !== Node.ELEMENT_NODE) return;
            // monitor mutation element itself
            if (node.matches && node.matches('input[type="checkbox"]:not([data-customized="true"])')) customizeElement(node);
            // monitor mutation element nasted child nodes
            if (node.querySelectorAll) {
            // 使用 Array.from 避免实时 NodeList 变化问题
                checkboxes = Array.from(node.querySelectorAll('input[type="checkbox"]:not([data-customized="true"])'));
                checkboxes.forEach(function(ele) {
                    customizeElement(ele);
                });
            }
        }

        function enableEvent () {
            let checkboxes = null;
            // all static checkbox input element customization
            checkboxes = Array.from(document.querySelectorAll('input[type="checkbox"]:not([data-customized="true"])'));
            checkboxes.forEach(function(ele) {
                customizeElement(ele);
            });
            // page mutation observer enablement for checkbox input element customization
            _data.observer = new MutationObserver((mutations) => {
                mutations.forEach(function(mutation) {
                    mutation.addedNodes.forEach(function(node) {
                        chkMutations(node);
                    });
                });
            });

            // enable observer
            _data.observer.observe(document.body, { childList: true, subtree: true, });
        }

        function disableEvent () {
            _data.observer.disconnect();
        }

        function _initMod () {
            enableEvent();
        }

        function _initProperty () {
            Object.defineProperty(thisMod, 'version', { get: function () { return _config.version; }});
        }

        function _initMethod () {
            Object.defineProperty(thisMod, 'Initialize', { value: _initMod, writable: false });
            Object.defineProperty(thisMod, 'Enable', { value: enableEvent, writable: false });
            Object.defineProperty(thisMod, 'Disable', { value: disableEvent, writable: false });
        }

        function __init () {
            // module properties
            _initProperty();
            _initMethod();
        }

        __init();

        return thisMod;

    }

    // define module
    const modScript = document.currentScript;
    const customRoot = modScript.dataset.root;
    const customName = modScript.dataset.name;

    let modRoot = typeof(customRoot) === 'string' && customRoot != '' && customRoot in w ? w[customRoot] : w;
    let modName = typeof(customName) === 'string' && customName != '' ? customName : 'dbCheckBox';
    
    if (!(modName in modRoot)) modRoot[modName] = new db_mod_checkbox();
})(window);