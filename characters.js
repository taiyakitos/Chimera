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
        quirk: text => text
    },
    enny: {
        color: "green",
        quirk: text => text.replace(/\b\w/g, character => character.toUpperCase())
    },
    sornice: {
        color: "#6598c7",
        quirk: text => {
            return text
            .replace(/o /gi, "ohoho ")
            .toLowerCase()
            
        }
    },
    wryan: {
        color: "#ab5f13",
        quirk: text => text.toUpperCase()
        },
    ganache: {
        color: "#95a818",
        quirk: text => {
            return text 
            .replace(/s/gi, "$")
            .replace(/c/gi, "¢")
            
        }
    }
};
