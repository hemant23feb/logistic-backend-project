'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    // Index on orders.status (used for filtering)
    await queryInterface.addIndex('orders', ['status'], {
      name: 'idx_orders_status'
    });

    // Index on orders.createdAt (used for sorting & date filters)
    await queryInterface.addIndex('orders', ['createdAt'], {
      name: 'idx_orders_created_at'
    });

    // Index on order_items.order_id (used for joins)
    await queryInterface.addIndex('order_items', ['order_id'], {
      name: 'idx_order_items_order_id'
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */

    await queryInterface.removeIndex('orders', 'idx_orders_status');
    await queryInterface.removeIndex('orders', 'idx_orders_created_at');
    await queryInterface.removeIndex('order_items', 'idx_order_items_order_id');
  }
};
