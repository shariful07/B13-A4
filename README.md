1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

   Ans: getElementById works with id and its reutrn element,
   getElementsByClassName works with class and its reutrn HTMLCollection,
   querySelector works with CSS selector and its reutrn element,
   querySelectorAll works with CSS selector and its reutrn NodeList,
   
3. How do you create and insert a new element into the DOM?

    Ans:
    const div = document.createElement('div');
     any class or id name.appendChild(div)
  
5. What is Event Bubbling? And how does it work?

   Ans: The process of propagating events from the target element up to its parent elements in the DOM hierarchy.
   
8. What is Event Delegation in JavaScript? Why is it useful?
   Ans: Instead of handling it where it was triggered, do it somewhere else.
9. What is the difference between preventDefault() and stopPropagation() methods?

    Ans:
       prventDefault() for using to stop default action
      If we use stopPropagation(), then when we click, the event will trigger on that layer.
