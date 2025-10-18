function Post(){
    return(
        <div>
            {
                props.posts.map(post =>(
                    <Post />
                ))
            }
        </div>
    )
}
export default Post;