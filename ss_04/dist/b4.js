"use strict";
function handleUnionType(input) {
    if (typeof input === "string") {
        console.log(input.length);
    }
    else {
        if (input % 2 === 0) {
            console.log("Đây là số chẵn");
        }
        else {
            console.log("Đây là số lẻ");
        }
    }
}
handleUnionType(5);
