 let firstname = "jayshree"
undefined
> console.log(firstname.length)
8
undefined
> (firstname[3])
's'
> firstname.at(3)
's'
> (firstname[-1])
undefined
> firstname.at(-1)
'e'
> firstname.toUpperCase()
'JAYSHREE'
> let city = "__Mumbai__"
undefined
> console.log city.trim()
console.log city.trim()
            
> console.log(city)
__Mumbai__
undefined
> city.trim()
'__Mumbai__'
let subject = "Javascript"
undefined
subject.slice(3,6)
'asc'
> subject.slice(-6)
'script'
subject.endsWith("script")
true
> subject.endsWith("Script")
false
subject.replace("Java", "Type")
'Typescript'
> subject
'Javascript'
 subject=subject.replace("Java", "Type")
'Typescript'
 let cities = ["Mumbai", "Pune", "Delhi", "Nagpur", 25]
undefined
> cities[1]
'Pune'
> console.log (cities[1])
Pune
undefined
cities.length
5
> cities.length[-1]
undefined
> cities[cities.length[-1]]
undefined
> cities[cities.length-2]
'Nagpur'
 cities[1]="Nashik"
'Nashik'
> console.log(cities)
[ 'Mumbai', 'Nashik', 'Delhi', 'Nagpur', 25 ]
undefined
 cities.push("thane")
6
cities.pop()
'thane'
> cities
[ 'Mumbai', 'Nashik', 'Delhi', 'Nagpur', 25 ]
cities.indexOf("Nashik")
1
 cities.indexOf("nashik")
-1
> cities.indexOf("Nagpur")
3
> cities.indexOf("nagpur")
-1
 let fruits = ["apple", "Mango","guava"]
undefined
> cities.concat(fruits)
[
  'Mumbai', 'Nashik',
  'Delhi',  'Nagpur',
  25,       'apple',
  'Mango',  'guava'
]
