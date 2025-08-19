/* GET homepage */
const index = (req, res) => {
  res.render('index', { title: 'Inventory Management System - A.Harshitha 23eg107d03' });
};

module.exports = {
  index
};
