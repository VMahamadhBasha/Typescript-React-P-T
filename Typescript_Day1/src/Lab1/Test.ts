 export default function Test(){
    let a=10;
    console.log(a);

    //let a="basha";
    console.log(a);

    //compilation error::::    Cannot redeclare block-scoped variable 'a'.
    // we Can't redeclare the number type of variable to string type in js.only we can assign similar type of data. 
    /*
           type script   ||||||||            js
                                     
           number,                        number
                                        
           strings
           bool
           any 
           unknown
           undefined







    */
}
Test();