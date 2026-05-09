let headEl = document.getElementById("headline-input")
let posts = document.getElementById("posts")
let contentEl = document.getElementById("content")
let submit = document.getElementById("submit-btn")
let editingPost = null
function clear(){
    headEl.value = ""
    contentEl.value = ""
}
submit.addEventListener('click', function(){
    let headline = headEl.value
    let content = contentEl.value
    if(editingPost === null){
        if(headline === "" || content === ""){
            alert("headline and content")
        }
        else{
            let newpost = document.createElement('div')
            newpost.innerHTML = "<h2 class='post-head'>" + headline + "</h2>" + "<p class='post-content'>" + content + "</P>" + '<button class="delete-btn"> Del </button>' + '<button class="edit-btn"> Edit </button>'
            newpost.querySelector('.delete-btn').addEventListener('click', function(){
                this.parentElement.remove()
            });
            newpost.querySelector('.edit-btn').addEventListener('click', function(){
                headEl.value = this.parentElement.querySelector('.post-head').textContent
                contentEl.value = this.parentElement.querySelector('.post-content').textContent
                editingPost = newpost
            })
            posts.appendChild(newpost)
            clear()
        }

    }
    else{
        editingPost.querySelector('.post-head').textContent = headEl.value
        editingPost.querySelector('.post-content').textContent = contentEl.value
        editingPost = null
        clear()
        
    }
    
});
