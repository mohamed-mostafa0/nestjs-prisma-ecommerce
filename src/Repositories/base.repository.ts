
interface IModelDelegate<T , CreateInput , UpdateInput , WhereUnique , Where> {
    create(args: {data:CreateInput}): Promise<T>
    findUnique(args: {where:WhereUnique}):Promise<T | null>
    findFirst(args: {where?:Where; orderBy?:any }):Promise<T | null>
    findMany(args?: {where?:Where; skip?:number ; take?:number ; orderBy?:any}):Promise<T[]>
    update(args: {where?:WhereUnique; data:UpdateInput}): Promise<T>
    delete(args: {where:WhereUnique}): Promise<T>
    deleteMany(args?: {where?:Where}): Promise<{count:number}>
    count(args: {where?:Where}): Promise<number>
}


export abstract class BaseRepository<
T,
CreateInput,
UpdateInput,
WhereUnique,
Where,
> {

    protected readonly delegate:IModelDelegate<T , CreateInput , UpdateInput , WhereUnique , Where>

    constructor(delegate:unknown){
        this.delegate = delegate as IModelDelegate<T , CreateInput , UpdateInput , WhereUnique , Where>
    }

    create(data:CreateInput): Promise<T>{
        return this.delegate.create({data})
    }

    findUnique(where:WhereUnique):Promise<T | null>{
        return this.delegate.findUnique({where})
    }

    findOne(where?:Where , orderBy?:any):Promise<T | null>{
        return this.delegate.findFirst({where , orderBy})
    }

    findMany(params?:{where?:Where; skip?:number ; take?:number ; orderBy?:any}): Promise<T[]>{
        return this.delegate.findMany(params)
    }

    update(where:WhereUnique , data:UpdateInput):Promise<T>{
        return this.delegate.update({where , data})
    }

    delete(where:WhereUnique):Promise<T | null>{
        return this.delegate.delete({where})
    }

    deleteMany(params?: {where?:Where}):Promise<{count:number}>{
        return this.delegate.deleteMany(params)
    }

    count(where?: Where): Promise<number> {
    return this.delegate.count({ where })
  }
}

