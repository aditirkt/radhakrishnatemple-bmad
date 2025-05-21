import React from 'react';

// Define proper types for the component props
interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MenuModal: React.FC<MenuModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  // Menu data from the table
  const menuData = {
    dates: {
      friday: { day: 'Friday', date: '20-Jun' },
      saturday: { day: 'Saturday', date: '21-Jun' },
      sunday: { day: 'Sunday', date: '22-Jun' },
    },
    items: [
      {
        item: 'Live Dosa Counter',
        available: ['friday', 'saturday', 'sunday'],
        price: '$10.00',
      },
      {
        item: 'Stir Fry Vegetables with White Rice',
        available: ['saturday'],
        price: '$10.00',
      },
      {
        item: 'Vada Pav',
        available: ['friday', 'saturday', 'sunday'],
        price: '$9.00',
      },
      {
        item: 'Naan Paneer',
        available: ['friday', 'saturday', 'sunday'],
        price: '$10.00',
      },
      {
        item: 'Samosa',
        available: ['friday', 'saturday', 'sunday'],
        price: '$5.00',
      },
      {
        item: 'Dhokla',
        available: ['friday', 'saturday', 'sunday'],
        price: '$5.00',
      },
      {
        item: 'Idli',
        available: ['friday', 'saturday', 'sunday'],
        price: '$9.00',
      },
      {
        item: 'Medhu Vada',
        available: ['friday', 'saturday', 'sunday'],
        price: '$9.00',
      },
      {
        item: 'Dahi Vada',
        available: ['friday', 'saturday', 'sunday'],
        price: '$6.00',
      },
      {
        item: 'Tomato Soup & Salad',
        available: ['saturday'],
        price: '$9.00',
      },
    ],
    platter: {
      title: 'YogaFest Platter On Saturday',
      price: '$15.99',
      items: ['Dhokla', 'Stir Fry Vegetables', 'Chana Masala', 'White Rice', 'Paratha', 'Dahi Wada'],
    },
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 font-marcellus">
      <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-primary text-white p-4 rounded-t-2xl flex justify-between items-center">
          <h2 className="text-xl md:text-2xl font-bold">Special Healthy Menu</h2>
          <button onClick={onClose} className="rounded-full bg-white/20 p-2 hover:bg-white/30 transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Modal content */}
        <div className="p-6">
          <p className="text-primary-text mb-6">
            Enjoy nutritious and delicious vegetarian meals at the Yugal Kunj Canteen throughout the event. Our menu
            offers a variety of healthy options prepared with fresh ingredients.
          </p>

          {/* Regular Menu */}
          <div className="overflow-x-auto mb-8">
            <h3 className="text-primary text-xl font-semibold mb-4">Daily Menu</h3>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-cream">
                  <th className="border border-primary/20 p-2 text-left text-primary-text">Item</th>
                  <th className="border border-primary/20 p-2 text-center text-primary-text">
                    {menuData.dates.friday.day}
                    <br />
                    {menuData.dates.friday.date}
                  </th>
                  <th className="border border-primary/20 p-2 text-center text-primary-text">
                    {menuData.dates.saturday.day}
                    <br />
                    {menuData.dates.saturday.date}
                  </th>
                  <th className="border border-primary/20 p-2 text-center text-primary-text">
                    {menuData.dates.sunday.day}
                    <br />
                    {menuData.dates.sunday.date}
                  </th>
                  <th className="border border-primary/20 p-2 text-center text-primary-text">Price</th>
                </tr>
              </thead>
              <tbody>
                {menuData.items.map((item, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-cream-light' : ''}>
                    <td className="border border-primary/20 p-2 text-primary-text">{item.item}</td>
                    <td className="border border-primary/20 p-2 text-center text-primary-text">
                      {item.available.includes('friday') ? '✓' : ''}
                    </td>
                    <td className="border border-primary/20 p-2 text-center text-primary-text">
                      {item.available.includes('saturday') ? '✓' : ''}
                    </td>
                    <td className="border border-primary/20 p-2 text-center text-primary-text">
                      {item.available.includes('sunday') ? '✓' : ''}
                    </td>
                    <td className="border border-primary/20 p-2 text-center text-primary-text">{item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Special Platter */}
          <div className="bg-light-beige/50 rounded-xl p-4 mb-6">
            <h3 className="text-primary text-xl font-semibold mb-3">{menuData.platter.title}</h3>
            <div className="flex flex-col md:flex-row justify-between">
              <div>
                <p className="font-medium text-primary-text mb-2">Enjoy our special platter with:</p>
                <ul className="list-disc pl-5 space-y-1 text-primary-text">
                  {menuData.platter.items.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 md:mt-0 md:ml-6 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-primary">{menuData.platter.price}</span>
                <span className="text-sm text-primary-light mt-1">Special Value</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="text-sm text-primary-light space-y-2">
            <p>* All meals are vegetarian and freshly prepared daily.</p>
            <p>* Special dietary requirements? Please speak with our canteen staff.</p>
            <p>* Menu items are subject to availability.</p>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 bg-gray-50 rounded-b-2xl flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-primary text-white rounded-full hover:bg-brightGold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuModal;
