'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Course extends Model {
    // Associate each course with a single user
    static associate(models) {
      Course.belongsTo(models.User, {
        foreignKey: 'userId'
      });
    }
  }

  // Define course attributes and validation rules
  Course.init({
    userId:{
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id'
      },
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: 'A course title is required',
        },
        notEmpty: {
          msg: 'Please provide a course title',
        },
      },
    }, 
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notNull: {
          msg: 'A course description is required',
        }, 
        notEmpty: {
          msg: 'Please enter a course description',
        },
      },
    },
    estimatedTime: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    materialsNeeded: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  }, {
    sequelize,
    modelName: 'Course',
  });
  
  return Course;
};