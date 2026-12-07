const characters = {
    Pete: {
        color: "#c9a42a",
        quirk: text => text
    },
    Lucy: {
        color: "#ff10bf",
        quirk: text => text.toLowerCase()
    },
    QUINZEL: {
        color: "purple",
        quirk: text => text
    },
    Enny: {
        color: "green",
        quirk: text => text
    },
    Sornice: { 
        color: "#6598c7",
        quirk: text => {
            text = text.replace("o ", "ohoho ");
            text = text.toLowerCase();
            return text;
        }
    },
    Wryan: {
        color: "#ab5f13",
        quirk: text => text.toUpperCase()
        },
    Ganache: {
        color: "#95a818",
        quirk: text => {
            text = text.replace("S", "$");
            text = text.replace("c", "¢");
            return text;
        }
    }


    }
