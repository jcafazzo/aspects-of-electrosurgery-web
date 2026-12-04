-- ===== member 4 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Uro1"
end

-- ===== member 5 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "clin99"
end

-- ===== member 6 [script] name='' spec=0003
on startMovie 
  repeat with i = 2 to 4
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
end

