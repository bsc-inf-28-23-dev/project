import { Test, TestingModule } from '@nestjs/testing';
import { BooksController } from './books.controller';
import { describe, beforeEach, it } from 'node:test';

describe('BooksController', () => {
  let controller: BooksController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BooksController],
    }).compile();

    controller = module.get<BooksController>(BooksController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
function expect(controller: BooksController) {
  throw new Error('Function not implemented.');
}

