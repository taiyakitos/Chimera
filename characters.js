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
        quirk: text => text
    },
    sornice: {
        color: "#6598c7",
        quirk: text => {
            text = text.replace("o ", "ohoho ");
            text = text.toLowerCase();
            return text;
        }
    },
    wryan: {
        color: "#ab5f13",
        quirk: text => text.toUpperCase()
        },
    ganache: {
        color: "#95a818",
        quirk: text => {
            text = text.replace("S", "$");
            text = text.replace("c", "¢");
            return text;
        }
    }
};
