
export const characters = {
    lucy: {
        color: "#ff10bf",
        quirk: text => text.toLowerCase()
    },
    quinzel: {
        color: "purple",
        style: {
            background: "linear-gradient(90deg, #8000ff, #ff00cc)",
            backgroundClip: "text",
            webkitBackgroundClip: "text",
            color: "transparent",
            webkitTextFillColor: "transparent"
        },
        quirk: text => text
    },
    enny: {
        color: "green",
        quirk: text => text.replace(/(^|[^\p{L}\p{N}])(\p{L})/gu,
            (match, separator, letter) => separator + letter.toUpperCase())
    },
    sornice: {
        color: "#6598c7",
        quirk: text => text
            .replace(/o(?=\s|$)/gi, "ohoho")
.replace(",","...")
            .toLowerCase()
    },
    wryan: {
        color: "#ab5f13",
        quirk: text => text.toUpperCase()
    },
    ganache: {
        color: "#95a818",
        quirk: text => text
            .replace(/s/gi, "$")
            .replace(/c/gi, "¢")
    }, 

caspian: {
    color: "#B85A00",
    quirk: text => text.replace(/O/g, "∅")
},

pete: {
    color: "#c9a42a",
    quirk: text => text
        .replace(/,/g, ",,")
        .replace(/\./g, ",")
},


toth: {
    color: "#8B0000",
    quirk: text => text
        .toLowerCase()
        .replace(/[time]/g, char => char.toUpperCase())
        .replace(/T/g, "⧖")
},

harlow: {
    color: "#65616A",
    quirk: text => text.toLowerCase()
},

frog: {
name: "Sapão", 
    color: "#354B35",
    quirk: text => text
        .replace(/o/gi, "OO")
        .replace(/u/gi, "℧")
},

taffy: {
    color: "#87CEEB",
    style: {
    background: "linear-gradient(to bottom, #397F9F, #C75B83)",
    backgroundClip: "text",
    webkitBackgroundClip: "text",
    color: "transparent",
    webkitTextFillColor: "transparent"
},
    quirk: text => text.replace(/o/gi, "@")
},

bom: {
name: "Beast of Mockery", 
    color: "#000000",
    style: {
        background: "radial-gradient(circle, #D66A98 0%, #000000 75%)", 
        webkitBackgroundClip: "text", 
        color: "transparent", 
        letterSpacing: "3px"
    },
    quirk: text => text.replace(/\./g, "...")
}
};
