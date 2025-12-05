
declare module "*.css" {
    const content: Record<string, string>;
    export default content
}

// type Mutate<T> = Partial<T> | ((prev:T)=>Partial<T>); 

// type PartialBy<T,K extends keyof T> =Omit<T,K> & Partial<Pick<T,K>>;


// type JsonValue =
//     | string
//     | number
//     | boolean
//     | null
//     | undefined
//     | JsonValue[]
//     | { [key: string]: JsonValue };