"use strict";
var Colors;
(function (Colors) {
    Colors[Colors["Red"] = 0] = "Red";
    Colors[Colors["Blue"] = 1] = "Blue";
    Colors[Colors["Green"] = 2] = "Green";
})(Colors || (Colors = {}));
let MyColor = Colors.Green;
console.log(MyColor); // It returns the index number not the string 
//# sourceMappingURL=enum.js.map