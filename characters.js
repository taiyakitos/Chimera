
export const characters = {
    pete: {
        color: "#c9a42a",
        quirk: text => text
    },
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
    }
};
