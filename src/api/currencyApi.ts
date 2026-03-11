export const getExchangeRates = async () => {
  try {
    const response = await fetch('https://v6.exchangerate-api.com/v6/7ec77eb28251439aaa0de3e2/latest/UAH');
    const data = await response.json();
    return data.rates;
  } catch (error) {
    console.error("Помилка завантаження курсів:", error);
    return null;
  }
};