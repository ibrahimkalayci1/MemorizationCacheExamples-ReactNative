interface Post{
    body:string,
    id:number,title:string,
    userId:number
}

interface Posts {
    posts:Post[]
}

export type {Posts,Post}