export enum PackageProperties {
    BULKY, HEAVY
}
export enum PackageStack {
    STANDARD = 'STANDARD', 
    SPECIAL = 'SPECIAL', 
    REJECTED = 'REJECTED'
}

export function sort(width: number, height: number, length: number, mass: number): PackageStack {
    const statuses:PackageProperties[] = [];
    const dims = [width, height, length];
    if (dims.find((dim) => dim >= 150) || dims[0]*dims[1]*dims[2] >= 1000000) {
        statuses.push(PackageProperties.BULKY);
    }
    if (mass >= 20) {
        statuses.push(PackageProperties.HEAVY);
    }

    switch (statuses.length) {
        case 0:
            return PackageStack.STANDARD;
        case 1:
            return PackageStack.SPECIAL;
        default:
            return PackageStack.REJECTED;
    }
}
