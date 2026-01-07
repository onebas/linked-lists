class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}

class LinkedList{
    constructor(){
        this.root = null;
    }

    append(value){
        let item = new Node(value);
        if(this.root==null){
            this.root = item;
        }
        else{
            let temp = this.root;
            while(temp.next != null){
                temp = temp.next;
            }
            temp.next = item;
        }

    }

    prepend(value){
        let item = new Node(value);
        item.next = this.root;
        this.root = item;
    }

    size(){
        let counter = 0;
        let temp = this.root;
        while(temp!=null){
            counter++;
            temp = temp.next;
        }

        return counter;
    }

    head(){
        if(this.root==null) return;
        return this.root.value;
    }

    tail(){
        if(this.root==null) return;
        let temp = this.root;
        while(temp.next != null){
            temp=temp.next;
        }
        return temp.value;
    }

    at(index){
        let temp = this.root;
        while(index>0){
            if(temp.next == null) break;
            temp = temp.next;
            index--;
        }

        if(index>0) return;
        return temp.value;
    }

    pop(){
        if(this.root==null) return;
        let temp = this.root.value;
        this.root = this.root.next;
        return temp;
    }

    contains(value){
        let temp = this.root;
        while(temp!=null){
            if(temp.value == value){
                return true;
            }
            temp=temp.next;
        }    
        return false;    
    }

    findIndex(value){
        let index = 0;
        let temp = this.root;

        while(temp!=null){
            if(temp.value==value){ 
                return index;
            }
            index++
            temp=temp.next;
        }

        return -1;
    }

    toString(){
        let temp = this.root;
        let output = '';
        while(temp != null){
            output += `( ${temp.value} ) -> `;
            temp = temp.next;
        } 
        output += "( null )";
        console.log(output);
    }

    insertAt(index, ...values){
        let length = this.size(); 
        if(index<0 || index > length) throw new RangeError("index is out of range");

        if(index==0){
            for(let value of values){
                this.prepend(value);
            }
            return;
        }
        if(index==length){
            for(let value of values){
                this.append(value);
            }
            return;
        }

        let prev = this.root;
        for(let i=1; i<index; i++){ 
            prev = prev.next;
        }

        let after = prev.next;
        let newList = new LinkedList();
        for(let value of values){
            newList.append(value);
        }
        let curr = newList.root;
        while(curr.next != null){
            curr = curr.next;
        }
        curr.next = after;
        prev.next = newList.root;
    }

    removeAt(index){
        let length = this.size()
        if(index<0 || index>=length) throw new RangeError("index is out of range");
        if(index == 0){
            this.root = this.root.next;
            return;
        }
        let temp = this.root;

        for(let i=1; i<index; i++){ 
            temp = temp.next;
        }

        temp.next = temp.next.next;

    }
}

const list = new LinkedList();


list.append("hello");
list.prepend("bye");
list.toString();


list.insertAt(1, "sadas", "asdsa", "asdaw", "qwewq");
list.toString()


list.removeAt(0);
list.toString()
list.removeAt(3);
list.toString()
