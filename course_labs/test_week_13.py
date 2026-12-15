from .week_13 import classify_failures,rough_word_count
import pytest
def test_labels(): assert classify_failures(['omission','factual_error','omission'])==['factual_error','omission']
def test_count(): assert rough_word_count('LLM evaluation works')==3
def test_invalid():
 with pytest.raises(ValueError): classify_failures(['unknown'])
