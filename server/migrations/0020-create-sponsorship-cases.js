import Sequelize, { DataTypes } from 'sequelize';

export async function up(queryInterface) {
  await queryInterface.createTable('sponsorship_cases', {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: Sequelize.literal('gen_random_uuid()'),
    },
    event_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'events', key: 'id' },
      onUpdate: 'CASCADE',
      onDelete: 'RESTRICT',
    },
    company_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'companies', key: 'id' },
      onUpdate: 'CASCADE',
      onDelete: 'RESTRICT',
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'PENDING',
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
    },
  });

  // إضافة قيد فريد يمنع تكرار نفس الشركة لنفس الفعالية
  await queryInterface.addConstraint('sponsorship_cases', {
    fields: ['event_id', 'company_id'],
    type: 'unique',
    name: 'unique_event_company_sponsorship',
  });

  await queryInterface.addIndex('sponsorship_cases', ['event_id'], {
    name: 'sponsorship_cases_event_id_idx',
  });
  await queryInterface.addIndex('sponsorship_cases', ['company_id'], {
    name: 'sponsorship_cases_company_id_idx',
  });
  await queryInterface.addIndex('sponsorship_cases', ['status'], {
    name: 'sponsorship_cases_status_idx',
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable('sponsorship_cases');
}