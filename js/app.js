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
            newpost.classList.add('card')
            let delbtn = document.createElement('button')
            delbtn.classList.add('delete-btn')
            delbtn.textContent="Delete"
            let editbtn = document.createElement('button')
            editbtn.classList.add('edit-btn')
            editbtn.textContent="Edit"
            newpost.innerHTML = "<h2 class='post-head'>" + headline + "</h2>" + "<p class='post-content'>" + content + "</P>" 
            let btnContainer = document.createElement('div')
            btnContainer.classList.add('card-buttons')
            btnContainer.appendChild(delbtn)
            btnContainer.appendChild(editbtn)
            newpost.appendChild(btnContainer)
            delbtn.addEventListener('click', function(){
                this.parentElement.parentElement.remove()
            });
            editbtn.addEventListener('click', function(){
                headEl.value = this.parentElement.parentElement.querySelector('.post-head').textContent
                contentEl.value = this.parentElement.parentElement.querySelector('.post-content').textContent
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
