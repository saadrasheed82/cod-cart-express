import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import Product from './Product';

interface GeneratedContentAttributes {
  id: number;
  productId: number;
  blogPost: string | null;
  generatedImages: string[] | null;
  affiliateLink: string | null;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt?: Date;
  updatedAt?: Date;
}

interface GeneratedContentCreationAttributes extends Optional<GeneratedContentAttributes, 'id' | 'blogPost' | 'generatedImages' | 'affiliateLink'> {}

class GeneratedContent extends Model<GeneratedContentAttributes, GeneratedContentCreationAttributes> implements GeneratedContentAttributes {
  public id!: number;
  public productId!: number;
  public blogPost!: string | null;
  public generatedImages!: string[] | null;
  public affiliateLink!: string | null;
  public status!: 'pending' | 'processing' | 'completed' | 'failed';
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

GeneratedContent.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'product_id',
      references: {
        model: 'products',
        key: 'id',
      },
    },
    blogPost: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'blog_post',
    },
    generatedImages: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: true,
      field: 'generated_images',
    },
    affiliateLink: {
      type: DataTypes.STRING(1000),
      allowNull: true,
      field: 'affiliate_link',
    },
    status: {
      type: DataTypes.ENUM('pending', 'processing', 'completed', 'failed'),
      allowNull: false,
      defaultValue: 'pending',
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'created_at',
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'updated_at',
    },
  },
  {
    sequelize,
    tableName: 'generated_content',
    timestamps: true,
    underscored: true,
  }
);

GeneratedContent.belongsTo(Product, {
  foreignKey: 'productId',
  as: 'product',
});

Product.hasMany(GeneratedContent, {
  foreignKey: 'productId',
  as: 'generatedContent',
});

export default GeneratedContent;
