const calculateBMI = () => {
    const weightInKg = parseFloat(weight);
    const heightInM = parseFloat(height) / 100; 
    if (isNaN(weightInKg) || isNaN(heightInM) || heightInM === 0) {
      return;
    }