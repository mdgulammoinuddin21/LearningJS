//making an object iterable

const employees = {
    [Symbol.iterator]() {

        let i=0;

        const data = [
            { id:1, name:"Moinuddin" },
            { id:2, name:"Dhoni" },
            { id:3, name:"Kohli" },
        ];

        return {
            next() {
                if(i < data.length) {//remembers i and data through closure
                    return {
                        value:data[i++],
                        done:false
                    };
                }
                else {
                    return {
                        value:undefined,
                        done:true
                    };
                }
            }
        };
    }
};

// for(const emp of employees) {
//     console.log(emp);
    
// }

const students = {
    async *[Symbol.asyncIterator]() {
        const data = [
            { id:1, name:"Moinuddin"},
            { id:2, name:"Rohit" },
            { id:3, name:"Rahul" },
        ];

        for(const student of data) {
            await new Promise((resolve, reject) => {
                setTimeout(()=>{
                    resolve();
                }, 1000);
            });

            yield student;
        }
    }
};

for await(const student of students) {
    console.log(student);
    
}