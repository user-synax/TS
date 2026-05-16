"use strict";
var Colors;
(function (Colors) {
    Colors[Colors["Red"] = 0] = "Red";
    Colors[Colors["Blue"] = 1] = "Blue";
    Colors[Colors["Green"] = 2] = "Green";
})(Colors || (Colors = {}));
let MyColor = Colors.Green;
console.log(MyColor);
// enum Status {
//     Pending,
//     Success,
//     Declined,
// }
// let firstOrder: Status = Status.Pending;
// setTimeout(() => {
//     firstOrder = Status.Success;
// }, 1000);
// console.log(firstOrder);
//# sourceMappingURL=enum.js.map