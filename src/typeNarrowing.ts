function getOrder(kind: string | number) {
    if (typeof kind === 'string') {
        return `making order for ${kind}`;
    }
    return `chai order ${kind}`;

}
function serveOrder(order: string | number) {
    if (order) {
        return `serving order for ${order}`;
    }
    return `Serving default masala chai `;

}

function orderChai(size: 'small' | 'medium' | 'large' | number) {
    if (size === "small") {
        return `Serving small chai`;
    }
    if (size === 'medium' || size === "large") {
        return `make extra chai`
    }
    return `chai order #${size}`
}

class KulhadChai {
    serve() {
        return `Serving kulhad chai`
    }
}
class CuttingChai {
    server() {
        return `Serving cutting chai`
    }
}

function serveChai(chai: KulhadChai | CuttingChai) {
    if (chai instanceof KulhadChai) {
        return chai.serve();
    }
}

type ChaiOrder = {
    type: string,
    sugar: number,
}

function isChaiOrder(obj: any): obj is ChaiOrder {
    return (
        typeof obj === "object" &&
        obj !== null &&
        typeof obj.type === "string" &&
        typeof obj.sugar === "number"
    )
}

function serveChaiOrder(item: ChaiOrder | string) {
    if (isChaiOrder(item)) {
        return `Serving ${item.type} chai with ${item.sugar} sugar`
    }
    return `Serving Custom chai ${item}`
}

type MasalaChai = { type: "masala"; spiceLevel: number };
type GingerChai = { type: "ginger"; }
type ElaichiChai = { type: "elaichi"; }

type Chai = MasalaChai | GingerChai | ElaichiChai;

function MakeChai(order: Chai) {
    switch (order.type) {
        case "masala":
            return `Masala chai`
            break;
        case "elaichi":
            return `Elaichi chai`
            break;
        case "ginger":
            return `Ginger chai`
            break;
        default:
            break;
    }
}

function brew(order: MasalaChai | GingerChai | ElaichiChai) {
    if ("spiceLevel" in order) {
        return `Brewing masala chai with spice level ${order.spiceLevel}`;
    }
}