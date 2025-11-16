// поскольку тема была на объекты/массивы/циклы решал все задачи «по старинке»  без использования методов массивов и коллекций

// все задачи решил спокойно кроме седьмой (поиск объекта по критериям) прям что-то очень тупил, после всех задач вернулся, смог решить давольно быстро, каким то чудом про метки вспомнил, которые никогда не использовал, но тут как раз нужно было на верхний уровень прыгнуть, наверное можно через break реализовать, но в целом если работает, то зачем менять))

// первая
const countEvenOdd = (nums) => {
  let even = 0;
  let odd = 0;

  for (const key of nums) {
    if (key % 2 == 0) {
      even += 1;
    } else {
      odd += 1;
    }
  }

  return {
    even,
    odd,
  };
};

// вторая
const minMax = (nums) => {
  let min = nums[0];
  let max = nums[0];

  for (const key of nums) {
    if (key < min) {
      min = key;
    } else if (key > max) {
      max = key;
    } else {
      continue;
    }
  }

  return {
    min,
    max,
  };
};

// третья
const wordFreq = (words) => {
  let object = {};
  for (const key of words) {
    if (key in object) {
      object[key] += 1;
    } else {
      object[key] = 1;
    }
  }

  return object;
};

// четвертая
const filterRange = (nums, min, max) => {
  const newArray = [];
  for (const key of nums) {
    if (key <= max && key >= min) {
      newArray.push(key);
    } else {
      continue;
    }
  }

  return newArray;
};

// пятая
const sumByKey = (items, key) => {
  let sum = 0;

  for (const item of items) {
    if (key in item && typeof item[key] === "number") {
      sum += item[key];
    }
  }

  return sum;
};

// шестая
const manualReverse = (arr) => {
  const newArray = [];

  for (const item of arr) {
    newArray.unshift(item);
  }

  return newArray;
};

// седьмая
const findByCriteria = (items, criteria) => {
  step: for (const item of items) {
    for (const crit in criteria) {
      if (item[crit] !== criteria[crit]) {
        continue step;
      }
    }
    return item;
  }

  return null;
};

// восьмая
const groupBy = (items, key) => {
  const result = {};

  for (const item of items) {
    if (item[key] in result) {
      result[item[key]].push(item);
    } else {
      result[item[key]] = [item];
    }
  }

  return result;
};

// девятая
const isPalindrome = (chars) => {
  for (let i = 0; i < chars.length / 2; i++) {
    if (chars[i] !== chars[chars.length - 1 - i]) {
      return false;
    }
  }

  return true;
};

// десятая
const compactObject = (obj) => {
  const newObj = {};

  for (const item in obj) {
    if (obj[item] !== null && obj[item] !== undefined && obj[item] !== "") {
      newObj[item] = obj[item];
    }
  }

  return newObj;
};

// одиннадцатая
const intersection = (arr1, arr2) => {
  const newArray = [];

  for (const item_of_arr1 of arr1) {
    for (const item_of_arr2 of arr2) {
      if (item_of_arr1 === item_of_arr2) {
        newArray.push(item_of_arr1);
        break;
      }
    }
  }

  return newArray;
};

// двенадцатая
const letterFrequency = (strings) => {
  const result = {};

  for (const item of strings) {
    for (const letter of item) {
      if (letter in result) {
        result[letter] += 1;
      } else {
        result[letter] = 1;
      }
    }
  }

  return result;
};

// тринадцатая
const sumMatchingKeys = (obj1, obj2) => {
  const obj = {};
  for (const item in obj1) {
    obj[item] = obj1[item];
  }

  for (const item in obj2) {
    if (item in obj) {
      obj[item] += obj2[item];
    } else {
      obj[item] = obj2[item];
    }
  }

  return obj;
};

// четырнадцатая
const removeAll = (arr, value) => {
  const newArray = [];

  for (const item of arr) {
    if (item !== value) {
      newArray.push(item);
    }
  }

  return newArray;
};

// пятнадцатая
const chunkArray = (arr, size) => {
  let newArr = [];
  for (let i = 0; i < arr.length; i += size) {
    let tempArr = [];
    if (arr.length - i < size) size = arr.length - i;
    for (let j = 0; j < size; j++) {
      tempArr = [...tempArr, arr[i + j]];
      console.log(tempArr);
    }
    newArr = [...newArr, tempArr];
  }

  return newArr;
};

// шестнадцатая
const invertObject = (obj) => {
  const newObj = {};

  for (const item in obj) {
    newObj[obj[item]] = item;
  }

  return newObj;
};

// семнадцатая
const indexPositions = (arr) => {
  const obj = {};

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] in obj) {
      obj[arr[i]] = [...obj[arr[i]], i];
    } else {
      obj[arr[i]] = [i];
    }
  }

  return obj;
};
