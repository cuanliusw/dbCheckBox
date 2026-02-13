# DeadlYBlinder Checkbox (dbCheckBox) Customization Style Component Module

## INFO:

- creator: DeadlYBlinder
- date: 2026-02-09
<br><br>
- checkbox customization style component module
- provides alternative checkbox style (larger box with check animation)
- provides customization against static checkbox type input within HTML document (included in <body>) and dynamic checkbox type input that injected with JavaScript
- provides both light and dark theme style for checkbox
- inherits default checkbox identities and properties

## UPDATE:

- [v1.01.01] - 2026-02-13
> - add customizing registration method to allow checkbox registration into user defined root object

- [v1.00.00] - 2026-02-09
> - initial release version

## USAGE:

### Module import
> if module files are in [dbCheckBox] directory
```html
<link rel="stylesheet" href="dbCheckBox/main.css">
<script src="dbCheckBox/main.js"></script>
```
> customize module registration is allow via `data-root` and `data-name` attribute
```html
<!-- User main package object :: myScriptPack-->
<!-- To add checkbox module as myScriptPack.customizeCheckbox, use -->
<link rel="stylesheet" href="dbCheckBox/main.css">
<script src="dbCheckBox/main.js" data-root="myScriptPack" data-name="customizeCheckbox"></script>
```

### Module initialization
- initialization will customize all checkbox type input within HTML document (included in <body>), and
- enable dynamic element injection monitor, customize all checkbox type inputs when added

> initialize checkbox module with onload event<br>
> (initialize when document is loaded)
```html
<head>
    ...
    <script>
        window.onload = function () {
            dbCheckBox.Initialize();
        }
    </script>
    ...
</head>
```

> initialize checkbox module at the end of `<body>` element
```html
<body>
    ...
    <script>
        dbCheckBox.Initialize();
    </script>
</body>
```

### Customization process
- customized checkbox requires a size-constraint (width and height) container for checkbox type input element to display properly (recommend 30px x 30px)
- original checkbox type input will be customized as follow:

> original input
```html
<body>
    ...
    <div class="checkbox-container" style="width:30px;height:30px">
        <input type="checkbox" id="checkbox1" name="checkbox1">
    </div>
    ...
</body>
```

> change to customized structure (after initialization)
```html
<body>
    ...
    <div class="checkbox-container" style="width:30px;height:30px">
        <div class="dbCheckBox">
            <div class="indicator">
                <div class="filler"></div>
            </div>
            <input type="checkbox" id="checkbox1" name="checkbox1" data-customized="true">
        </div>
    </div>
    ...
</body>
```

> NOTE: customized checkbox input will have data-customized attribute (property) within element,
> this is indication flag for customized input

> dynamically add checkbox input (innerHTML)
```html
<body>
    <div class="checkbox-container" style="width:30px;height:30px"></div>

    <script>
        dbCheckBox.Initialize();

        let checkboxContainer = document.querySelector(".checkbox-container");
        checkboxContainer.innerHTML = '<input type="checkbox" id="checkbox2" name="checkbox2">';
        // this will dynamically add checkbox input into checkbox-container
        // meanwhile, this input will be customized once it is added into HTML document (body)
        // NOTE: do not use data-customized attribute in input element, this will disrupt the customization process
    </script>
</body>
```

> dynamically add checkbox input (createElement)
```html
<body>
    <div class="checkbox-container" style="width:30px;height:30px"></div>

    <script>
        dbCheckBox.Initialize();

        let checkboxContainer = document.querySelector(".checkbox-container");
        let newELement = document.createElement('input');
        newElement.type = 'checkbox';
        newElement.id = 'checkbox2';
        newElement.name = 'checkbox2';
        checkboxContainer.appendChild(newElement);
        // this will dynamically add checkbox input into checkbox-container
        // meanwhile, this input will be customized once it is added into HTML document (body)
    </script>
</body>
```

### Color theme
- default uses light theme

> light theme
```html
<body data-theme="light">
    ...
</body>
```

> dark theme
```html
<body data-theme="dark">
    ...
</body>
```
